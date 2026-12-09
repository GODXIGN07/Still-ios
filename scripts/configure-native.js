const fs = require('fs');
const path = require('path');

const root = path.resolve(process.env.STILL_NATIVE_ROOT || path.join(__dirname, '..'));
const arg = (process.argv[2] || 'all').toLowerCase();

function ensureContains(content, needle, insertBefore, addition) {
  if (content.includes(needle)) return content;
  if (!content.includes(insertBefore)) {
    throw new Error(`Could not locate anchor "${insertBefore}" while configuring native files.`);
  }
  return content.replace(insertBefore, `${addition}\n${insertBefore}`);
}

function findMainActivity(androidAppDir) {
  const javaRoot = path.join(androidAppDir, 'app', 'src', 'main', 'java');
  if (!fs.existsSync(javaRoot)) return null;
  const stack = [javaRoot];
  while (stack.length) {
    const current = stack.pop();
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.name === 'MainActivity.java') {
        return fullPath;
      }
    }
  }
  return null;
}

function configureAndroid() {
  const androidDir = path.join(root, 'android');
  if (!fs.existsSync(androidDir)) {
    console.log('android/ not found; skipping Android native setup.');
    return;
  }

  const resDrawableDir = path.join(androidDir, 'app', 'src', 'main', 'res', 'drawable');
  fs.mkdirSync(resDrawableDir, { recursive: true });
  const statIconXml = `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M21,12.79A9,9 0 1,1 11.21,3A7,7 0 0,0 21,12.79Z" />
</vector>
`;
  fs.writeFileSync(path.join(resDrawableDir, 'ic_stat_still.xml'), statIconXml, 'utf8');

  const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');
  if (fs.existsSync(manifestPath)) {
    let manifest = fs.readFileSync(manifestPath, 'utf8');
    const permissions = [
      'android.permission.POST_NOTIFICATIONS',
      'android.permission.ACCESS_NOTIFICATION_POLICY',
      'android.permission.FOREGROUND_SERVICE',
      'android.permission.FOREGROUND_SERVICE_SPECIAL_USE',
      'android.permission.WAKE_LOCK',
      'android.permission.VIBRATE',
      'android.permission.SCHEDULE_EXACT_ALARM'
    ];
    for (const perm of permissions) {
      manifest = ensureContains(
        manifest,
        perm,
        '</manifest>',
        `    <uses-permission android:name="${perm}" />`
      );
    }
    const serviceDeclaration = `        <service
            android:name=".StillTimerService"
            android:exported="false"
            android:foregroundServiceType="specialUse">
            <property
                android:name="android.app.PROPERTY_SPECIAL_USE_FGS_SUBTYPE"
                android:value="Ongoing focus timer and stopwatch notification in notification shade" />
        </service>`;
    manifest = ensureContains(
      manifest,
      'StillTimerService',
      '</application>',
      serviceDeclaration
    );
    fs.writeFileSync(manifestPath, manifest, 'utf8');
  }

  const mainActivityPath = findMainActivity(androidDir);
  if (!mainActivityPath) {
    throw new Error('MainActivity.java not found inside android/');
  }
  const existingMain = fs.readFileSync(mainActivityPath, 'utf8');
  const pkgMatch = existingMain.match(/package\s+([a-zA-Z0-9_.]+)\s*;/);
  const pkgName = pkgMatch ? pkgMatch[1] : 'com.still.focus';
  const javaDir = path.dirname(mainActivityPath);

  const timerServiceJava = `package ${pkgName};

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;

public class StillTimerService extends Service {
    public static final String ACTION_START = "com.still.focus.action.START_ONGOING";
    public static final String ACTION_STOP = "com.still.focus.action.STOP_ONGOING";
    public static final String EXTRA_TITLE = "title";
    public static final String EXTRA_BODY = "body";
    public static final String EXTRA_IS_COUNTDOWN = "isCountdown";
    public static final String EXTRA_WHEN_MS = "whenMs";
    public static final String EXTRA_STOP_AT_MS = "stopAtMs";

    private static final String CHANNEL_ID = "still_ongoing_timer_v1";
    private static final int NOTIFICATION_ID = 99100;

    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Runnable autoStopRunnable = new Runnable() {
        @Override
        public void run() {
            stopOngoingAndSelf();
        }
    };

    @Override
    public void onCreate() {
        super.onCreate();
        ensureChannel();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP.equals(intent.getAction())) {
            stopOngoingAndSelf();
            return START_NOT_STICKY;
        }

        String title = intent != null && intent.getStringExtra(EXTRA_TITLE) != null
                ? intent.getStringExtra(EXTRA_TITLE)
                : "still.";
        String body = intent != null && intent.getStringExtra(EXTRA_BODY) != null
                ? intent.getStringExtra(EXTRA_BODY)
                : "";
        boolean isCountdown = intent != null && intent.getBooleanExtra(EXTRA_IS_COUNTDOWN, true);
        long now = System.currentTimeMillis();
        long whenMs = intent != null ? intent.getLongExtra(EXTRA_WHEN_MS, now) : now;
        long stopAtMs = intent != null ? intent.getLongExtra(EXTRA_STOP_AT_MS, 0L) : 0L;

        ensureChannel();
        Notification notification = buildNotification(title, body, isCountdown, whenMs);
        if (Build.VERSION.SDK_INT >= 34) {
            startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
        } else {
            startForeground(NOTIFICATION_ID, notification);
        }

        handler.removeCallbacks(autoStopRunnable);
        if (isCountdown && stopAtMs > now) {
            handler.postDelayed(autoStopRunnable, Math.max(250L, stopAtMs - now + 350L));
        }

        return START_REDELIVER_INTENT;
    }

    @Override
    public void onDestroy() {
        handler.removeCallbacks(autoStopRunnable);
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    private void stopOngoingAndSelf() {
        handler.removeCallbacks(autoStopRunnable);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            stopForeground(STOP_FOREGROUND_REMOVE);
        } else {
            stopForeground(true);
        }
        stopSelf();
    }

    private void ensureChannel() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (nm == null || nm.getNotificationChannel(CHANNEL_ID) != null) return;
        NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                "Focus Timer",
                NotificationManager.IMPORTANCE_LOW
        );
        channel.setDescription("Ongoing focus timer and stopwatch status");
        channel.setShowBadge(false);
        channel.setSound(null, null);
        channel.enableVibration(false);
        channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(channel);
    }

    private Notification buildNotification(String title, String body, boolean isCountdown, long whenMs) {
        Intent launchIntent = new Intent(this, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent contentIntent = PendingIntent.getActivity(this, 0, launchIntent, piFlags);

        int iconRes = getResources().getIdentifier("ic_stat_still", "drawable", getPackageName());
        if (iconRes == 0) {
            iconRes = android.R.drawable.ic_lock_idle_alarm;
        }

        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(this, CHANNEL_ID)
                : new Notification.Builder(this);

        builder.setSmallIcon(iconRes)
                .setContentTitle(title)
                .setContentText(body)
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .setShowWhen(true)
                .setWhen(whenMs)
                .setUsesChronometer(true)
                .setContentIntent(contentIntent)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setCategory(Notification.CATEGORY_PROGRESS);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            builder.setChronometerCountDown(isCountdown);
        }
        return builder.build();
    }
}
`;
  fs.writeFileSync(path.join(javaDir, 'StillTimerService.java'), timerServiceJava, 'utf8');

  const pluginJava = `package ${pkgName};

import android.app.Activity;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.provider.Settings;

import androidx.core.content.ContextCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "StillSystem")
public class StillSystemPlugin extends Plugin {

    @PluginMethod
    public void startOngoingTimer(PluginCall call) {
        Context context = getContext();
        String title = call.getString("title", "still.");
        String body = call.getString("body", "");
        boolean isCountdown = Boolean.TRUE.equals(call.getBoolean("isCountdown", true));
        long now = System.currentTimeMillis();
        long whenMs = call.getDouble("whenMs", (double) now).longValue();
        long stopAtMs = isCountdown ? whenMs : 0L;

        Intent intent = new Intent(context, StillTimerService.class);
        intent.setAction(StillTimerService.ACTION_START);
        intent.putExtra(StillTimerService.EXTRA_TITLE, title);
        intent.putExtra(StillTimerService.EXTRA_BODY, body);
        intent.putExtra(StillTimerService.EXTRA_IS_COUNTDOWN, isCountdown);
        intent.putExtra(StillTimerService.EXTRA_WHEN_MS, whenMs);
        intent.putExtra(StillTimerService.EXTRA_STOP_AT_MS, stopAtMs);

        try {
            ContextCompat.startForegroundService(context, intent);
            call.resolve();
        } catch (Exception ex) {
            call.reject("Could not start ongoing timer service", ex);
        }
    }

    @PluginMethod
    public void stopOngoingTimer(PluginCall call) {
        Context context = getContext();
        try {
            Intent intent = new Intent(context, StillTimerService.class);
            context.stopService(intent);
        } catch (Exception ignored) {}
        call.resolve();
    }

    @PluginMethod
    public void getDndStatus(PluginCall call) {
        NotificationManager nm = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
        boolean supported = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && nm != null;
        boolean granted = supported && nm.isNotificationPolicyAccessGranted();
        boolean active = granted && nm.getCurrentInterruptionFilter() != NotificationManager.INTERRUPTION_FILTER_ALL;
        JSObject ret = new JSObject();
        ret.put("supported", supported);
        ret.put("granted", granted);
        ret.put("active", active);
        ret.put("platform", "android");
        call.resolve(ret);
    }

    @PluginMethod
    public void setDndEnabled(PluginCall call) {
        boolean enabled = Boolean.TRUE.equals(call.getBoolean("enabled", false));
        NotificationManager nm = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
        JSObject ret = new JSObject();
        ret.put("platform", "android");

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M || nm == null) {
            ret.put("supported", false);
            ret.put("granted", false);
            ret.put("active", false);
            call.resolve(ret);
            return;
        }

        ret.put("supported", true);
        if (!nm.isNotificationPolicyAccessGranted()) {
            ret.put("granted", false);
            ret.put("active", false);
            ret.put("requestedPermission", true);
            try {
                Intent intent = new Intent(Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS);
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(intent);
            } catch (Exception ignored) {}
            call.resolve(ret);
            return;
        }

        nm.setInterruptionFilter(
                enabled ? NotificationManager.INTERRUPTION_FILTER_PRIORITY : NotificationManager.INTERRUPTION_FILTER_ALL
        );
        boolean active = nm.getCurrentInterruptionFilter() != NotificationManager.INTERRUPTION_FILTER_ALL;
        ret.put("granted", true);
        ret.put("active", active);
        ret.put("requestedPermission", false);
        call.resolve(ret);
    }

    @PluginMethod
    public void setImmersiveFullscreen(PluginCall call) {
        boolean enabled = Boolean.TRUE.equals(call.getBoolean("enabled", true));
        Activity activity = getActivity();
        if (activity != null) {
            activity.runOnUiThread(() -> applyImmersiveMode(activity, enabled));
        }
        call.resolve();
    }

    public static void applyImmersiveMode(Activity activity, boolean enabled) {
        if (activity == null || activity.getWindow() == null) return;
        WindowCompat.setDecorFitsSystemWindows(activity.getWindow(), !enabled);
        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(
                activity.getWindow(),
                activity.getWindow().getDecorView()
        );
        if (controller == null) return;
        controller.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        if (enabled) {
            controller.hide(WindowInsetsCompat.Type.navigationBars());
        } else {
            controller.show(WindowInsetsCompat.Type.navigationBars());
        }
    }
}
`;
  fs.writeFileSync(path.join(javaDir, 'StillSystemPlugin.java'), pluginJava, 'utf8');

  let mainActivityJava = existingMain.replace(/\r\n/g, '\n');
  if (mainActivityJava.includes('super.onCreate(savedInstanceState)')) {
    mainActivityJava = ensureContains(
      mainActivityJava,
      'StillSystemPlugin.class',
      '        super.onCreate(savedInstanceState);',
      '        registerPlugin(StillSystemPlugin.class);'
    );
  } else {
    mainActivityJava = `package ${pkgName};

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(StillSystemPlugin.class);
        super.onCreate(savedInstanceState);
        StillSystemPlugin.applyImmersiveMode(this, true);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            StillSystemPlugin.applyImmersiveMode(this, true);
        }
    }
}
`;
  }
  fs.writeFileSync(mainActivityPath, mainActivityJava, 'utf8');
  console.log(`Configured Android native files in ${javaDir}`);
}

function configureIos() {
  const iosAppDelegatePath = path.join(root, 'ios', 'App', 'App', 'AppDelegate.swift');
  if (!fs.existsSync(iosAppDelegatePath)) {
    console.log('ios/App/App/AppDelegate.swift not found; skipping iOS native setup.');
    return;
  }

  let appDelegate = fs.readFileSync(iosAppDelegatePath, 'utf8').replace(/\r\n/g, '\n');
  if (appDelegate.includes('StillSystemPlugin')) {
    console.log('iOS StillSystemPlugin already configured.');
    return;
  }

  appDelegate = ensureContains(
    appDelegate,
    'import UserNotifications',
    'import Capacitor',
    'import UserNotifications'
  );

  appDelegate = appDelegate.replace(
    '    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {\n        // Override point for customization after application launch.\n        return true\n    }',
    `    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        DispatchQueue.main.async { [weak self] in
            self?.registerStillSystemPluginIfNeeded()
        }
        return true
    }`
  );

  appDelegate = appDelegate.replace(
    '    var window: UIWindow?',
    '    var window: UIWindow?\n    private var stillSystemRegistered = false'
  );

  appDelegate = appDelegate.replace(
    '    func applicationDidBecomeActive(_ application: UIApplication) {\n        // Restart any tasks that were paused (or not yet started) while the application was inactive. If the application was previously in the background, optionally refresh the user interface.\n    }',
    `    func applicationDidBecomeActive(_ application: UIApplication) {
        registerStillSystemPluginIfNeeded()
    }

    private func registerStillSystemPluginIfNeeded() {
        guard !stillSystemRegistered else { return }
        if let bridgeVC = window?.rootViewController as? CAPBridgeViewController,
           let bridge = bridgeVC.bridge {
            bridge.registerPluginInstance(StillSystemPlugin())
            stillSystemRegistered = true
        }
    }`
  );

  const swiftPlugin = `

@objc(StillSystemPlugin)
public class StillSystemPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "StillSystemPlugin"
    public let jsName = "StillSystem"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "startOngoingTimer", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopOngoingTimer", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getDndStatus", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "setDndEnabled", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openAppSettings", returnType: CAPPluginReturnPromise)
    ]

    private let ongoingIdentifier = "still_ongoing_timer"

    @objc public func startOngoingTimer(_ call: CAPPluginCall) {
        let title = call.getString("title") ?? "still."
        let body = call.getString("body") ?? ""
        let center = UNUserNotificationCenter.current()
        center.getNotificationSettings { settings in
            let authorized = settings.authorizationStatus == .authorized || settings.authorizationStatus == .provisional
            guard authorized else {
                call.resolve()
                return
            }
            let content = UNMutableNotificationContent()
            content.title = title
            content.body = body
            content.sound = nil
            if #available(iOS 15.0, *) {
                content.interruptionLevel = .passive
            }
            let request = UNNotificationRequest(identifier: self.ongoingIdentifier, content: content, trigger: nil)
            center.add(request) { _ in
                call.resolve()
            }
        }
    }

    @objc public func stopOngoingTimer(_ call: CAPPluginCall) {
        let center = UNUserNotificationCenter.current()
        center.removePendingNotificationRequests(withIdentifiers: [ongoingIdentifier])
        center.removeDeliveredNotifications(withIdentifiers: [ongoingIdentifier])
        call.resolve()
    }

    @objc public func getDndStatus(_ call: CAPPluginCall) {
        call.resolve([
            "supported": false,
            "granted": false,
            "active": false,
            "platform": "ios"
        ])
    }

    @objc public func setDndEnabled(_ call: CAPPluginCall) {
        call.resolve([
            "supported": false,
            "granted": false,
            "active": false,
            "platform": "ios"
        ])
    }

    @objc public func openAppSettings(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let url = URL(string: UIApplication.openSettingsURLString) {
                UIApplication.shared.open(url)
            }
            call.resolve()
        }
    }
}
`;

  appDelegate = appDelegate.trimEnd() + swiftPlugin;
  fs.writeFileSync(iosAppDelegatePath, appDelegate, 'utf8');
  console.log(`Configured iOS StillSystemPlugin in ${iosAppDelegatePath}`);
}

if (arg === 'android' || arg === 'all') configureAndroid();
if (arg === 'ios' || arg === 'all') configureIos();
