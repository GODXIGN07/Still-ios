(() => {
  const $ = (id) => document.getElementById(id);
  const APP_MAKER_CREDIT = "made by still.";
  const LANGUAGE_KEY = "still-language-v1";
  const translations = {
    "지금 이 순간에 집중하세요.":"Focus on this moment", "오늘의 집중 시간을":"Your focus time for today", "만들어 볼까요?":"Shall we make it?", "오늘 공부할 과목":"Today's subjects", "과목별로 시간을 모아요":"Track time by subject", "과목 추가":"Add subject", "과목 만들기":"Add subject", "집중할 준비가 됐어요":"Ready to focus", "타이머":"Timer", "스톱워치":"Stopwatch", "집중 시작":"Start focusing", "집중 시간 선택":"Choose focus time", "시간 버튼 이름":"Preset name", "시간(분)":"Time (minutes)", "버튼 만들기":"Create preset", "집중 사운드":"Focus sounds", "자연 녹음 · 기기 생성":"Field recording · Device audio", "소리는 기기에서 생성돼요":"Sounds are generated on your device", "빗소리":"Rain", "차분한 빗방울":"Gentle raindrops", "비행기":"Airplane", "일정한 저음":"Steady low hum", "도서관":"Library", "부드러운 룸 노이즈":"Soft room noise", "화이트 노이즈":"White noise", "사운드 재생":"Play sound", "볼륨":"Volume", "오늘의 기록":"Today's records", "과목별 누적":"Subject totals", "오늘 기록":"Today", "오늘 집중":"Focused today", "완료 세션":"Completed sessions", "연속 기록":"Day streak", "아직 기록이 없어요. 첫 집중을 시작해 보세요.":"No records yet. Start your first focus session.", "분위기 테마":"Appearance theme", "편안한 색으로 집중해요":"Choose a calming color", "세이지":"Sage", "나이트":"Night", "오션":"Ocean", "샌드":"Sand", "집중":"Focus", "사운드":"Sounds", "기록":"Records", "설정":"Settings", "기록 초기화":"Reset records", "언어 / Language":"Language", "앱 표시 언어":"App language", "기록 관리":"Record management", "저장된 공부 기록 관리":"Manage saved study records", "과목 설정":"Subject settings", "기록할 과목":"Subject to track", "새 과목 이름":"New subject name", "타이머 및 스톱워치":"Timer and stopwatch", "시간 측정 방식":"Time mode", "달이 차오를수록 집중도 쌓여요":"As the moon fills, your focus grows", "타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요.":"When the timer ends, your focus time is saved to the selected subject.", "집중은 작은 선택에서 시작돼요.":"Focus starts with a small choice.", "새로운 집중을 시작해요":"Start a new focus session", "초승달처럼 집중이 차오르고 있어요":"Focus is growing like a crescent moon", "반달을 지나고 있어요":"You are halfway there", "보름달을 향해 가고 있어요":"Moving toward a full moon", "보름달처럼 꽉 채웠어요":"Fully focused, like a full moon", "집중 세션":"FOCUS SESSION", "기타":"Other", "25분":"25 min", "50분":"50 min", "90분":"90 min", "25분 집중 세션":"25 min focus session", "50분 집중 세션":"50 min focus session", "90분 집중 세션":"90 min focus session" 
  };
  Object.assign(translations, {"선택한 시간":"Selected time", "시간":"h", "분":"min", "1시간":"1 hour", "시간 초기화":"Reset time"});
  const englishToKorean = Object.fromEntries(Object.entries(translations).map(([ko,en])=>[en,ko]));
  const extraTranslations = {
    ja: {"지금 이 순간에 집중하세요.":"今この瞬間に集中しましょう。","오늘의 집중 시간을":"今日の集中時間を","만들어 볼까요?":"始めてみましょうか？","오늘 공부할 과목":"今日勉強する科目","과목별로 시간을 모아요":"科目ごとに時間を記録します","과목 추가":"科目を追加","과목 만들기":"科目を追加","집중할 준비가 됐어요":"集中する準備ができました","타이머":"タイマー","스톱워치":"ストップウォッチ","집중 시작":"集中を始める","집중 시간 선택":"集中時間を選択","시간 버튼 이름":"プリセット名","시간(분)":"時間（分）","버튼 만들기":"作成","집중 사운드":"集中サウンド","자연 녹음 · 기기 생성":"自然録音・端末生成","소리는 기기에서 생성돼요":"サウンドは端末上で生成されます","빗소리":"雨音","차분한 빗방울":"穏やかな雨音","비행기":"飛行機","일정한 저음":"一定の低い音","도서관":"図書館","부드러운 룸 노이즈":"穏やかな環境音","화이트 노이즈":"ホワイトノイズ","사운드 재생":"サウンドを再生","볼륨":"音量","오늘의 기록":"今日の記録","과목별 누적":"科目別の合計","오늘 기록":"今日の記録","오늘 집중":"今日の集中時間","완료 세션":"完了したセッション","연속 기록":"連続記録","아직 기록이 없어요. 첫 집중을 시작해 보세요.":"記録はまだありません。最初の集中セッションを始めましょう。","분위기 테마":"カラーテーマ","편안한 색으로 집중해요":"落ち着く色を選びましょう","세이지":"セージ","나이트":"ナイト","오션":"オーシャン","샌드":"サンド","집중":"集中","사운드":"サウンド","기록":"記録","설정":"設定","기록 초기화":"記録をリセット","언어":"言語","앱 표시 언어":"アプリの表示言語","기록 관리":"記録管理","저장된 공부 기록 관리":"保存した学習記録を管理","과목 설정":"科目設定","기록할 과목":"記録する科目","새 과목 이름":"新しい科目名","타이머 및 스톱워치":"タイマーとストップウォッチ","시간 측정 방식":"時間の計測方法","달이 차오를수록 집중도 쌓여요":"月が満ちるように集中も積み重なります","타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요.":"タイマーが終了すると、選択した科目に集中時間が記録されます。","집중은 작은 선택에서 시작돼요.":"集中は小さな選択から始まります。", "새로운 집중을 시작해요":"新しい集中を始めましょう", "초승달처럼 집중이 차오르고 있어요":"三日月のように集中が満ちていきます", "반달을 지나고 있어요":"半月を過ぎました", "보름달을 향해 가고 있어요":"満月に向かって集中しています", "보름달처럼 꽉 채웠어요":"満月のように集中できました", "집중 세션":"集中セッション", "기타":"その他", "25분":"25分", "50분":"50分", "90분":"90分", "25분 집중 세션":"25分の集中セッション", "50분 집중 세션":"50分の集中セッション", "90분 집중 세션":"90分の集中セッション"},
    zh: {"지금 이 순간에 집중하세요.":"专注于此刻。","오늘의 집중 시간을":"今天的专注时长","만들어 볼까요?":"开始吧？","오늘 공부할 과목":"今天学习的科目","과목별로 시간을 모아요":"按科目记录时间","과목 추가":"添加科目","과목 만들기":"添加科目","집중할 준비가 됐어요":"已准备好专注","타이머":"计时器","스톱워치":"秒表","집중 시작":"开始专注","집중 시간 선택":"选择专注时长","시간 버튼 이름":"预设名称","시간(분)":"时间（分钟）","버튼 만들기":"创建","집중 사운드":"专注音效","자연 녹음 · 기기 생성":"实景录音 · 设备生成","소리는 기기에서 생성돼요":"声音由设备生成","빗소리":"雨声","차분한 빗방울":"轻柔雨滴声","비행기":"飞机","일정한 저음":"平稳低频声","도서관":"图书馆","부드러운 룸 노이즈":"柔和环境音","화이트 노이즈":"白噪音","사운드 재생":"播放声音","볼륨":"音量","오늘의 기록":"今日记录","과목별 누적":"各科目累计","오늘 기록":"今日记录","오늘 집중":"今日专注","완료 세션":"完成次数","연속 기록":"连续记录","아직 기록이 없어요. 첫 집중을 시작해 보세요.":"还没有记录。开始你的第一次专注吧。","분위기 테마":"主题颜色","편안한 색으로 집중해요":"选择舒适的颜色","세이지":"鼠尾草绿","나이트":"夜色","오션":"海洋蓝","샌드":"沙色","집중":"专注","사운드":"音效","기록":"记录","설정":"设置","기록 초기화":"清除记录","언어":"语言","앱 표시 언어":"应用显示语言","기록 관리":"记录管理","저장된 공부 기록 관리":"管理已保存的学习记录","과목 설정":"科目设置","기록할 과목":"要记录的科目","새 과목 이름":"新科目名称","타이머 및 스톱워치":"计时器和秒表","시간 측정 방식":"计时方式","달이 차오를수록 집중도 쌓여요":"专注如月光般逐渐累积","타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요.":"计时结束后，专注时长将记录到所选科目。","집중은 작은 선택에서 시작돼요.":"专注始于一个小小的选择。", "새로운 집중을 시작해요":"开始新的专注", "초승달처럼 집중이 차오르고 있어요":"专注如新月般逐渐增长", "반달을 지나고 있어요":"专注已过半", "보름달을 향해 가고 있어요":"正朝满月迈进", "보름달처럼 꽉 채웠어요":"像满月一样充满专注", "집중 세션":"专注时段", "기타":"其他", "25분":"25分钟", "50분":"50分钟", "90분":"90分钟", "25분 집중 세션":"25分钟专注时段", "50분 집중 세션":"50分钟专注时段", "90분 집중 세션":"90分钟专注时段"}
  };
  // Complete the translations for interface copy that was previously left in Korean.
  const missingTranslations = {
    en: {
      "당신만의 방식으로 집중하세요.": "Focus in your own way.",
      "당신만의 분위기를 만들어 보세요.": "Create your own atmosphere.",
      "빗소리는 자연 녹음(오프라인 시 기기 생성), 나머지는 기기에서 직접 생성돼요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "Rain uses a real recording (with generated fallback offline); other sounds are generated on your device. Start at a low volume with headphones.",
      "대기 중": "Standby", "불러오는 중...": "Loading...", "재생 중": "Playing", "재생 중 (기기 생성)": "Playing (generated)",
      "음소거 전환": "Toggle mute", "집중 시작 시 자동 재생": "Auto-play on focus start", "켜짐": "On", "꺼짐": "Off",
      "네트워크 연결이 불안정해 기기에서 생성한 빗소리로 재생해요.": "Using device-generated rain due to connection.",
      "실제 녹음 음원이 아닌 생성형 사운드 효과예요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "These are generated sound effects, not actual recordings. Start at a low volume when using headphones.",
      "작은 걸음들이 모여 큰 변화를 만듭니다.": "Small steps add up to big changes.",
      "사운드 정지": "Stop sound", "집중 사운드": "Focus sounds", "일정한 배경음": "Steady background noise",
      "타이머": "Timer", "스톱워치": "Stopwatch", "분위기 테마": "Color theme",
      "편안한 색으로 집중해요": "Focus with calming colors", "기록 관리": "Record management",
      "저장된 공부 기록 관리": "Manage saved study records", "기록 초기화": "Reset records",
      "앱 표시 언어": "App display language", "세이지": "Sage", "나이트": "Night", "오션": "Ocean", "샌드": "Sand",
      "기타": "Other", "1분": "1 min", "0분": "0 min", "1분 미만": "Less than 1 min"
    },
    ja: {
      "당신만의 방식으로 집중하세요.": "自分らしい方法で集中しましょう。",
      "당신만의 분위기를 만들어 보세요.": "自分だけの雰囲気を作りましょう。",
      "빗소리는 자연 녹음(오프라인 시 기기 생성), 나머지는 기기에서 직접 생성돼요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "雨音は自然録音（オフライン時は端末生成）、その他は端末で直接生成されます。イヤホン使用時は小さい音量から始めてください。",
      "대기 중": "待機中", "불러오는 중...": "読み込み中...", "재생 중": "再生中", "재생 중 (기기 생성)": "再生中（端末生成）",
      "음소거 전환": "ミュート切替", "집중 시작 시 자동 재생": "集中開始時に自動再生", "켜짐": "オン", "꺼짐": "オフ",
      "네트워크 연결이 불안정해 기기에서 생성한 빗소리로 재생해요.": "接続が不安定なため、端末で生成した雨音を再生します。",
      "실제 녹음 음원이 아닌 생성형 사운드 효과예요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "実際の録音ではなく、生成されたサウンドエフェクトです。イヤホン使用時は音量を小さくして始めてください。",
      "작은 걸음들이 모여 큰 변화를 만듭니다.": "小さな一歩が集まって大きな変化になります。",
      "사운드 정지": "サウンドを停止", "집중 사운드": "集中サウンド", "일정한 배경음": "一定の環境音",
      "타이머": "タイマー", "스톱워치": "ストップウォッチ", "분위기 테마": "カラーテーマ",
      "편안한 색으로 집중해요": "落ち着く色で集中しましょう", "기록 관리": "記録管理",
      "저장된 공부 기록 관리": "保存した学習記録を管理", "기록 초기화": "記録をリセット",
      "앱 표시 언어": "アプリの表示言語", "세이지": "セージ", "나이트": "ナイト", "오션": "オーシャン", "샌드": "サンド",
      "기타": "その他", "1분": "1分", "0분": "0分", "1분 미만": "1分未満"
    },
    zh: {
      "당신만의 방식으로 집중하세요.": "用自己的方式专注。",
      "당신만의 분위기를 만들어 보세요.": "营造属于自己的氛围。",
      "빗소리는 자연 녹음(오프라인 시 기기 생성), 나머지는 기기에서 직접 생성돼요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "雨声采用实景录音（离线时由设备生成），其余音效均由设备直接生成。使用耳机时请从较低音量开始。",
      "대기 중": "待机中", "불러오는 중...": "加载中...", "재생 중": "播放中", "재생 중 (기기 생성)": "播放中（设备生成）",
      "음소거 전환": "切换静音", "집중 시작 시 자동 재생": "开始专注时自动播放", "켜짐": "开启", "꺼짐": "关闭",
      "네트워크 연결이 불안정해 기기에서 생성한 빗소리로 재생해요.": "网络连接不稳定，已切换为设备生成的雨声。",
      "실제 녹음 음원이 아닌 생성형 사운드 효과예요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "这些是生成式音效，并非真实录音。使用耳机时请从较低音量开始。",
      "작은 걸음들이 모여 큰 변화를 만듭니다.": "点滴积累，成就巨大改变。",
      "사운드 정지": "停止播放", "집중 사운드": "专注音效", "일정한 배경음": "稳定背景音",
      "타이머": "计时器", "스톱워치": "秒表", "분위기 테마": "主题颜色",
      "편안한 색으로 집중해요": "用舒适的颜色专注", "기록 관리": "记录管理",
      "저장된 공부 기록 관리": "管理已保存的学习记录", "기록 초기화": "重置记录",
      "앱 표시 언어": "应用显示语言", "세이지": "鼠尾草绿", "나이트": "夜色", "오션": "海洋蓝", "샌드": "沙色",
      "기타": "其他", "1분": "1分钟", "0분": "0分钟", "1분 미만": "不足1分钟"
    }
  };
  Object.assign(translations, missingTranslations.en);
  Object.assign(extraTranslations.ja, missingTranslations.ja);
  Object.assign(extraTranslations.zh, missingTranslations.zh);
  const stopwatchTranslations = {
    en: {"스톱워치 시작":"Start stopwatch", "스톱워치 준비 완료":"Stopwatch ready", "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.":"Press the stop button to finish and save a stopwatch session. Study time is tracked while it runs.", "타이머 초기화":"Reset timer", "스톱워치 초기화":"Reset stopwatch", "시간 초기화":"Time reset", "세션을 종료했어요":"Session ended", "세션을 기록했어요":"Session saved", "30초 이하의 기록은 저장하지 않았어요.":"Sessions of 30 seconds or less are not saved.", "기록할 공부 시간이 없어요.":"There is no study time to save.", "공부 시간을 저장했어요. 잘했어요!":"Study time saved. Well done!", "진행 중인 세션을 먼저 종료하거나 초기화해 주세요.":"Finish or reset the current session first.", "모드를 바꾸려면 먼저 일시정지해 주세요.":"Pause before switching modes.", "시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.":"Reset the current session before changing the duration.", "한 시간의 집중을 채웠어요 · 다음 달 주기로 이어져요":"One hour of focus completed · continuing into the next lunar cycle"},
    ja: {"스톱워치 시작":"ストップウォッチを開始", "스톱워치 준비 완료":"ストップウォッチの準備完了", "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.":"停止ボタンを押すと計測を終了して記録します。計測中も学習時間は記録されます。", "타이머 초기화":"タイマーをリセット", "스톱워치 초기화":"ストップウォッチをリセット", "시간 초기화":"時間をリセット", "세션을 종료했어요":"セッションを終了しました", "세션을 기록했어요":"セッションを記録しました", "30초 이하의 기록은 저장하지 않았어요.":"30秒以下のセッションは保存されません。", "기록할 공부 시간이 없어요.":"記録する学習時間がありません。", "공부 시간을 저장했어요. 잘했어요!":"学習時間を保存しました。お疲れさま！", "진행 중인 세션을 먼저 종료하거나 초기화해 주세요.":"進行中のセッションを終了またはリセットしてください。", "모드를 바꾸려면 먼저 일시정지해 주세요.":"モードを切り替える前に一時停止してください。", "시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.":"時間を変更する前に現在のセッションをリセットしてください。", "한 시간의 집중을 채웠어요 · 다음 달 주기로 이어져요":"1時間の集中を達成しました · 次の月のサイクルへ続きます"},
    zh: {"스톱워치 시작":"开始秒表", "스톱워치 준비 완료":"秒表已准备就绪", "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.":"点击停止按钮结束并保存计时。计时过程中也会累计学习时长。", "타이머 초기화":"重置计时器", "스톱워치 초기화":"重置秒表", "시간 초기화":"时间已重置", "세션을 종료했어요":"时段已结束", "세션을 기록했어요":"时段已记录", "30초 이하의 기록은 저장하지 않았어요.":"少于或等于30秒的时段不会保存。", "기록할 공부 시간이 없어요.":"没有可保存的学习时长。", "공부 시간을 저장했어요. 잘했어요!":"学习时长已保存，做得好！", "진행 중인 세션을 먼저 종료하거나 초기화해 주세요.":"请先结束或重置当前时段。", "모드를 바꾸려면 먼저 일시정지해 주세요.":"请先暂停，再切换模式。", "시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.":"更改时长前，请先重置当前时段。", "한 시간의 집중을 채웠어요 · 다음 달 주기로 이어져요":"已专注满一小时 · 继续进入下一个月相周期"}
  };
  // Explicit stopwatch UI copy: keep these exact Korean source strings available
  // to every language, including status text refreshed after a language switch.
  const stopwatchUiCopy = {
    en: {
      "스톱워치 준비 완료": "Stopwatch ready",
      "스톱워치 시작": "Start stopwatch",
      "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.": "Press Stop to finish and save your stopwatch session. Study time is counted while the stopwatch is running."
    },
    ja: {
      "스톱워치 준비 완료": "ストップウォッチの準備ができました",
      "스톱워치 시작": "ストップウォッチを開始",
      "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.": "終了ボタンを押すと計測を終了して記録します。計測中も学習時間が加算されます。"
    },
    zh: {
      "스톱워치 준비 완료": "秒表已准备就绪",
      "스톱워치 시작": "开始秒表",
      "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.": "点击结束按钮即可完成并保存计时。秒表运行期间也会累计学习时长。"
    }
  };
  Object.assign(translations, stopwatchTranslations.en, stopwatchUiCopy.en);
  Object.assign(extraTranslations.ja, stopwatchTranslations.ja, stopwatchUiCopy.ja);
  Object.assign(extraTranslations.zh, stopwatchTranslations.zh, stopwatchUiCopy.zh);
  // Records screen labels and dynamically rendered statistics.
  const recordLabels = {
    en: {"오늘의 기록":"Today's records", "오늘 집중":"Focused today", "완료 세션":"Completed sessions", "연속 기록":"Day streak", "과목별 누적":"Subject totals", "오늘 기록":"Today", "아직 기록이 없어요. 첫 집중을 시작해 보세요.":"No records yet. Start your first focus session.", "타이머":"Timer", "스톱워치":"Stopwatch", "회":"sessions", "일":"days"},
    ja: {"오늘의 기록":"今日の記録", "오늘 집중":"今日の集中時間", "완료 세션":"完了したセッション", "연속 기록":"連続記録", "과목별 누적":"科目別の累計", "오늘 기록":"今日の記録", "아직 기록이 없어요. 첫 집중을 시작해 보세요。":"記録はまだありません。最初の集中セッションを始めましょう。", "아직 기록이 없어요. 첫 집중을 시작해 보세요.":"記録はまだありません。最初の集中セッションを始めましょう。", "타이머":"タイマー", "스톱워치":"ストップウォッチ", "회":"回", "일":"日"},
    zh: {"오늘의 기록":"今日记录", "오늘 집중":"今日专注", "완료 세션":"完成时段", "연속 기록":"连续记录", "과목별 누적":"各科目累计", "오늘 기록":"今日记录", "아직 기록이 없어요. 첫 집중을 시작해 보세요.":"还没有记录。开始你的第一次专注吧。", "타이머":"计时器", "스톱워치":"秒表", "회":"次", "일":"天"}
  };
  Object.assign(translations, recordLabels.en);
  Object.assign(extraTranslations.ja, recordLabels.ja);
  Object.assign(extraTranslations.zh, recordLabels.zh);
  Object.assign(extraTranslations.ja, {"선택한 시간":"選択した時間", "시간":"時間", "분":"分", "1시간":"1時間", "시간 초기화":"時間をリセット"});
  Object.assign(extraTranslations.zh, {"선택한 시간":"已选时长", "시간":"小时", "분":"分钟", "1시간":"1小时", "시간 초기화":"重置时长"});
  // Keep immutable Korean source copy for every static text/attribute. Never translate
  // already-translated text: every language switch starts from this canonical snapshot.

  const dynamicCopy = {
    en: {"분":"min", "시간":"h", "시간이 초기화됐어요":"Time reset", "일시정지했어요":"Paused", "집중 시간이 끝났어요":"Focus time is over", "세션 완료! 잘했어요 🎉":"Session complete! Well done 🎉", "공부 시간을 과목 기록에 저장했어요.":"Study time saved to the subject record.", "먼저 시간 추가 버튼으로 집중 시간을 선택해 주세요.":"Choose a focus duration using the add-time buttons first.", "과목 이름을 입력해 주세요.":"Enter a subject name.", "이미 있는 과목이에요.":"That subject already exists.", "과목":"subject", "과목을 추가했어요.":"Subject added.", "기록과 과목을 초기화했어요.":"Records and subjects have been reset.", "테마를 변경했어요.":"Theme changed.", "사운드를 재생하지 못했어요. 다시 눌러 주세요.":"Could not play the sound. Please try again.", "빗소리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.":"Could not load rain audio. Check your internet connection."},
    ja: {"분":"分", "시간":"時間", "시간이 초기화됐어요":"時間をリセットしました", "일시정지했어요":"一時停止しました", "집중 시간이 끝났어요":"集中時間が終了しました", "세션 완료! 잘했어요 🎉":"セッション完了！お疲れさま 🎉", "공부 시간을 과목 기록에 저장했어요.":"学習時間を科目の記録に保存しました。", "먼저 시간 추가 버튼으로 집중 시간을 선택해 주세요.":"時間追加ボタンで集中時間を選択してください。", "과목 이름을 입력해 주세요.":"科目名を入力してください。", "이미 있는 과목이에요.":"この科目はすでにあります。", "과목":"科目", "과목을 추가했어요.":"科目を追加しました。", "기록과 과목을 초기화했어요.":"記録と科目をリセットしました。", "테마를 변경했어요.":"テーマを変更しました。", "사운드를 재생하지 못했어요. 다시 눌러 주세요.":"サウンドを再生できませんでした。もう一度お試しください。", "빗소리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.":"雨音を読み込めませんでした。インターネット接続を確認してください。"},
    zh: {"분":"分钟", "시간":"小时", "시간이 초기화됐어요":"时长已重置", "일시정지했어요":"已暂停", "집중 시간이 끝났어요":"专注时间结束", "세션 완료! 잘했어요 🎉":"时段完成！做得好 🎉", "공부 시간을 과목 기록에 저장했어요.":"学习时长已保存到科目记录。", "먼저 시간 추가 버튼으로 집중 시간을 선택해 주세요.":"请先使用增加时长按钮选择专注时间。", "과목 이름을 입력해 주세요.":"请输入科目名称。", "이미 있는 과목이에요.":"该科目已存在。", "과목":"科目", "과목을 추가했어요.":"已添加科目。", "기록과 과목을 초기화했어요.":"记录和科目已重置。", "테마를 변경했어요.":"主题已更改。", "사운드를 재생하지 못했어요. 다시 눌러 주세요.":"无法播放音效，请重试。", "빗소리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.":"无法加载雨声音效，请检查网络连接。"}
  };
  const completeTranslations = {
    en: {
      "언어": "Language",
      "나이트": "Night",
      "5분": "5 min",
      "10분": "10 min",
      "30분": "30 min",
      "60분": "60 min",
      "예: 수학, 영어, 과학": "e.g. Math, English, Science",
      "버튼 이름 (미입력 시 시간 표시)": "Button name (blank = time)",
      "사용자 지정 시간 추가": "Add custom duration",
      "사용자 지정 시간": "Custom durations",
      "세션 종료 및 기록": "End and save session",
      "달을 둘러싼 원형 집중 진행 표시": "Circular focus progress around the moon",
      "실제 달의 위상처럼 변하는 달": "Moon that changes phase with your progress",
      "달의 위상": "Moon phase",
      "24시간 공부 타임라인": "24-hour study timeline",
      "오늘 과목별 공부 시간대": "Today's study timeline by subject",
      "공부한 시간만 표시돼요. 일시정지한 시간은 제외됩니다.": "Only active study time is shown. Paused time is excluded.",
      "아직 오늘의 공부 기록이 없어요.": "No study records for today yet.",
      "작품": "Art",
      "앱 테마 선택": "App theme selection",
      "언어 선택": "Language selection",
      "테마 선택": "Theme selection",
      "메인 메뉴": "Main navigation",
      "닫기": "Close",
      "나만의 집중 루틴을": "Deepen your own",
      "더 깊게": "focus routine",
      "이 MVP에서는 결제 기능이 아직 연결되지 않았어요. 먼저 무료 버전으로 사용성을 확인하고, 실제 구독 결제는 사용자 검증 후 추가하세요.": "Payments are not connected in this MVP yet. Try the free version first; real subscriptions will come after user validation.",
      "나만의 사운드 프리셋 저장": "Save custom sound presets",
      "주간·월간 집중 리포트": "Weekly & monthly focus reports",
      "추가 환경 사운드 팩": "Extra ambient sound packs",
      "알겠어요": "Got it",
      "매일의 작은 기록이 작품이 됩니다.": "YOUR DAILY PROGRESS, YOUR ART",
      "매일의 공부 기록을 모아 나만의 9일 작품을 완성해 보세요.": "Collect your daily study records to complete your 9-day artwork.",
      "작품 배경 사진": "Artwork background photo",
      "사진 선택": "Choose photo",
      "작품 시작일": "Artwork start date",
      "9일 작품 전체 미리보기": "9-day artwork full preview",
      "인스타그램 프로필은 최신 게시물이 왼쪽 위에 표시됩니다. 따라서 9일 차가 왼쪽 위, 1일 차가 오른쪽 아래에 배치된 미리보기입니다. 칸을 누르면 해당 날짜의 표지와 상세 리포트를 편집·다운로드할 수 있습니다.": "Instagram profiles display the newest post at the top left, so Day 9 is placed at the top left and Day 1 at the bottom right. Tap a tile to edit and download that day's cover and report.",
      "오늘을 휴식일로 표시": "Mark selected day as rest day",
      "새 작품 시작": "Start new artwork",
      "오늘의 타일": "Today's tile",
      "게시 대기": "Ready to post",
      "게시 완료": "Posted",
      "1. 표지 이미지": "1. Cover image",
      "표지 다운로드": "Download cover",
      "2. 상세 공부 리포트": "2. Detailed study report",
      "리포트 다운로드": "Download report",
      "두 이미지 다운로드": "Download both images",
      "인스타그램 게시 완료 표시": "Mark as posted on Instagram",
      "이미지는 기기에서 생성됩니다. 자동 게시 기능은 포함되지 않습니다.": "Images are generated on your device. Automatic posting is not included.",
      "일시정지": "Pause",
      "알람 끄기": "Stop alarm",
      "시간을 초기화했어요": "Time reset",
      "시간 버튼을 삭제했어요.": "Preset removed.",
      "1~600분 사이의 시간을 입력해 주세요.": "Enter a duration between 1 and 600 minutes.",
      "심호흡 건너뛰기": "Skip breathing",
      "편안한 속도로 호흡해 보세요.": "Breathe at a comfortable pace.",
      "심호흡을 마치거나 건너뛴 뒤 모드를 바꿔 주세요.": "Finish or skip breathing before switching modes.",
      "심호흡이 일시정지됐어요. 네모 버튼을 다시 누르면 이어서 진행해요.": "Breathing paused. Press the square button again to resume.",
      "심호흡을 일시정지했어요": "Breathing paused",
      "심호흡을 이어서 진행해요": "Resuming breathing",
      "천천히 4초 동안 숨을 들이마셔 보세요.": "Slowly breathe in for 4 seconds.",
      "부드럽게 6초 동안 숨을 내쉬어 보세요.": "Gently breathe out for 6 seconds.",
      "들이마시기": "Inhale",
      "내쉬기": "Exhale",
      "초": "s",
      "이 기기에 저장된 집중 기록과 과목을 모두 초기화할까요?": "Reset all saved focus records, subjects, and Focus Footprint artwork on this device?",
      "집중 전 잠깐의 심호흡은 집중력을 최대 60%까지\n향상시킨다는 연구결과가 있어요.": "Studies suggest a brief deep breath before focusing can boost focus by up to 60%.",
      "'집중 시작' 버튼을 꾹 누르면 잠깐의 심호흡이 가능해요.": "Press and hold 'Start focusing' to begin a short breathing guide.",
      "심호흡하는 도중에 스킵할 수 있어요.": "You can skip the breathing exercise at any time.",
      "좋아요! 첫 5분을 해냈어요. 이 흐름을 이어가세요.": "Nice! First 5 minutes done. Keep this rhythm going.",
      "10분째 집중 중이에요. 아주 잘하고 있어요.": "10 minutes of focus. You're doing great.",
      "벌써 15분! 당신의 집중이 쌓이고 있어요.": "15 minutes already! Your focus is building up.",
      "20분을 채웠어요. 서두르지 말고 한 걸음씩.": "20 minutes reached. Take it steady, one step at a time.",
      "30분 달성! 잠깐 어깨를 풀고 다시 집중해요.": "30 minutes! Relax your shoulders for a moment and refocus.",
      "40분째예요. 여기까지 온 자신을 믿어요.": "40 minutes in. Trust yourself for coming this far.",
      "50분을 해냈어요. 마지막까지 차분하게 가봐요.": "50 minutes completed. Stay calm through the finish.",
      "마지막 10분이에요. 지금 페이스면 충분해요.": "Last 10 minutes. Your current pace is plenty.",
      "한 시간의 집중을 채웠어요. 정말 잘했어요!": "One full hour of focus completed. Well done!",
      "시작 화면": "Start screen",
      "위로 스와이프하여 시작": "Swipe up to begin",
      "집중 설정 및 타이머": "Focus settings and timer"
    },
    ja: {
      "언어": "言語",
      "나이트": "ナイト",
      "5분": "5分",
      "10분": "10分",
      "30분": "30分",
      "60분": "60分",
      "예: 수학, 영어, 과학": "例：数学、英語、科学",
      "버튼 이름 (미입력 시 시간 표시)": "ボタン名（空欄＝時間）",
      "사용자 지정 시간 추가": "カスタム時間を追加",
      "사용자 지정 시간": "カスタム時間",
      "세션 종료 및 기록": "セッションを終了して記録",
      "달을 둘러싼 원형 집중 진행 표시": "月を囲む円形の集中進捗表示",
      "실제 달의 위상처럼 변하는 달": "実際の月のように満ち欠けする月",
      "달의 위상": "月の満ち欠け",
      "24시간 공부 타임라인": "24時間学習タイムライン",
      "오늘 과목별 공부 시간대": "今日の科目別学習時間帯",
      "공부한 시간만 표시돼요. 일시정지한 시간은 제외됩니다.": "集中した時間のみ表示されます。一時停止した時間は除外されます。",
      "아직 오늘의 공부 기록이 없어요.": "今日の学習記録はまだありません。",
      "작품": "作品",
      "앱 테마 선택": "アプリテーマ選択",
      "언어 선택": "言語選択",
      "테마 선택": "テーマ選択",
      "메인 메뉴": "メインメニュー",
      "닫기": "閉じる",
      "나만의 집중 루틴을": "自分だけの集中ルーティンを",
      "더 깊게": "さらに深く",
      "이 MVP에서는 결제 기능이 아직 연결되지 않았어요. 먼저 무료 버전으로 사용성을 확인하고, 실제 구독 결제는 사용자 검증 후 추가하세요.": "このMVPではまだ決済機能が連携されていません。まずは無料版でお試しいただき、実際のサブスクリプションは検証後に追加されます。",
      "나만의 사운드 프리셋 저장": "オリジナルサウンドプリセット保存",
      "주간·월간 집중 리포트": "週間・月間の集中レポート",
      "추가 환경 사운드 팩": "追加の環境サウンドパック",
      "알겠어요": "わかりました",
      "매일의 작은 기록이 작품이 됩니다.": "毎日の小さな記録が作品になります。",
      "매일의 공부 기록을 모아 나만의 9일 작품을 완성해 보세요.": "毎日の学習記録を集めて、自分だけの9日間の作品を完成させましょう。",
      "작품 배경 사진": "作品の背景写真",
      "사진 선택": "写真を選択",
      "작품 시작일": "作品の開始日",
      "9일 작품 전체 미리보기": "9日間の作品全体プレビュー",
      "인스타그램 프로필은 최신 게시물이 왼쪽 위에 표시됩니다. 따라서 9일 차가 왼쪽 위, 1일 차가 오른쪽 아래에 배치된 미리보기입니다. 칸을 누르면 해당 날짜의 표지와 상세 리포트를 편집·다운로드할 수 있습니다.": "Instagramのプロフィールは最新の投稿が左上に表示されるため、9日目が左上、1日目が右下に配置されます。マスを押すとその日の表紙と詳細レポートを編集・ダウンロードできます。",
      "오늘을 휴식일로 표시": "選択した日を休息日にする",
      "새 작품 시작": "新しい作品を始める",
      "오늘의 타일": "今日のタイル",
      "게시 대기": "投稿待ち",
      "게시 완료": "投稿完了",
      "1. 표지 이미지": "1. 表紙画像",
      "표지 다운로드": "表紙をダウンロード",
      "2. 상세 공부 리포트": "2. 詳細学習レポート",
      "리포트 다운로드": "レポートをダウンロード",
      "두 이미지 다운로드": "両方の画像をダウンロード",
      "인스타그램 게시 완료 표시": "Instagramに投稿済みとしてマーク",
      "이미지는 기기에서 생성됩니다. 자동 게시 기능은 포함되지 않습니다.": "画像は端末上で生成されます。自動投稿機能は含まれません。",
      "일시정지": "一時停止",
      "알람 끄기": "アラームを止める",
      "시간을 초기화했어요": "時間をリセットしました",
      "시간 버튼을 삭제했어요.": "時間ボタンを削除しました。",
      "1~600분 사이의 시간을 입력해 주세요.": "1〜600分の間で入力してください。",
      "심호흡 건너뛰기": "深呼吸をスキップ",
      "편안한 속도로 호흡해 보세요.": "楽なペースで呼吸してみましょう。",
      "심호흡을 마치거나 건너뛴 뒤 모드를 바꿔 주세요.": "深呼吸を終えるかスキップしてからモードを切り替えてください。",
      "심호흡이 일시정지됐어요. 네모 버튼을 다시 누르면 이어서 진행해요.": "深呼吸を一時停止しました。四角ボタンをもう一度押すと再開します。",
      "심호흡을 일시정지했어요": "深呼吸を一時停止しました",
      "심호흡을 이어서 진행해요": "深呼吸を再開します",
      "천천히 4초 동안 숨을 들이마셔 보세요.": "ゆっくり4秒かけて息を吸いましょう。",
      "부드럽게 6초 동안 숨을 내쉬어 보세요.": "やさしく6秒かけて息を吐きましょう。",
      "들이마시기": "吸う",
      "내쉬기": "吐く",
      "초": "秒",
      "이 기기에 저장된 집중 기록과 과목을 모두 초기화할까요?": "この端末に保存された集中記録・科目・Focus Footprint作品をすべてリセットしますか？",
      "집중 전 잠깐의 심호흡은 집중력을 최대 60%까지\n향상시킨다는 연구결과가 있어요.": "集中前の短い深呼吸は、集中力を最大60%高めるという研究結果があります。",
      "'집중 시작' 버튼을 꾹 누르면 잠깐의 심호흡이 가능해요.": "「集中を始める」ボタンを長押しすると、短い深呼吸を行えます。",
      "심호흡하는 도중에 스킵할 수 있어요.": "深呼吸の途中でもいつでもスキップできます。",
      "좋아요! 첫 5분을 해냈어요. 이 흐름을 이어가세요.": "いいですね！最初の5分を達成しました。この流れを続けましょう。",
      "10분째 집중 중이에요. 아주 잘하고 있어요.": "10分間集中しています。とても順調です。",
      "벌써 15분! 당신의 집중이 쌓이고 있어요.": "もう15分！集中がしっかり積み重なっています。",
      "20분을 채웠어요. 서두르지 말고 한 걸음씩.": "20分達成です。焦らず一歩ずつ進みましょう。",
      "30분 달성! 잠깐 어깨를 풀고 다시 집중해요.": "30分達成！少し肩の力を抜いてまた集中しましょう。",
      "40분째예요. 여기까지 온 자신을 믿어요.": "40分目です。ここまで来た自分を信じましょう。",
      "50분을 해냈어요. 마지막까지 차분하게 가봐요.": "50分やり切りました。最後まで落ち着いていきましょう。",
      "마지막 10분이에요. 지금 페이스면 충분해요.": "ラスト10分です。今のペースで十分です。",
      "한 시간의 집중을 채웠어요. 정말 잘했어요!": "1時間の集中を達成しました。本当によく頑張りました！",
      "시작 화면": "スタート画面",
      "위로 스와이프하여 시작": "上にスワイプして開始",
      "집중 설정 및 타이머": "集中設定とタイマー"
    },
    zh: {
      "언어": "语言",
      "나이트": "夜色",
      "5분": "5分钟",
      "10분": "10分钟",
      "30분": "30分钟",
      "60분": "60分钟",
      "예: 수학, 영어, 과학": "例如：数学、英语、科学",
      "버튼 이름 (미입력 시 시간 표시)": "按钮名称（留空=时长）",
      "사용자 지정 시간 추가": "添加自定义时长",
      "사용자 지정 시간": "自定义时长",
      "세션 종료 및 기록": "结束并保存时段",
      "달을 둘러싼 원형 집중 진행 표시": "围绕月亮的圆形专注进度指示",
      "실제 달의 위상처럼 변하는 달": "随进度变化月相的月亮",
      "달의 위상": "月相",
      "24시간 공부 타임라인": "24小时学习时间线",
      "오늘 과목별 공부 시간대": "今日各科目学习时段",
      "공부한 시간만 표시돼요. 일시정지한 시간은 제외됩니다.": "仅显示实际学习时间，已暂停的时间不计入。",
      "아직 오늘의 공부 기록이 없어요.": "今天还没有学习记录。",
      "작품": "作品",
      "앱 테마 선택": "应用主题选择",
      "언어 선택": "语言选择",
      "테마 선택": "主题选择",
      "메인 메뉴": "主菜单",
      "닫기": "关闭",
      "나만의 집중 루틴을": "让你的专注习惯",
      "더 깊게": "更加深入",
      "이 MVP에서는 결제 기능이 아직 연결되지 않았어요. 먼저 무료 버전으로 사용성을 확인하고, 실제 구독 결제는 사용자 검증 후 추가하세요.": "当前 MVP 尚未接入支付功能。请先体验免费版本，实际订阅将在验证后再行接入。",
      "나만의 사운드 프리셋 저장": "保存专属音效预设",
      "주간·월간 집중 리포트": "周度与月度专注报告",
      "추가 환경 사운드 팩": "更多环境音效包",
      "알겠어요": "知道了",
      "매일의 작은 기록이 작품이 됩니다.": "每天的点滴记录，终将绘成你的作品。",
      "매일의 공부 기록을 모아 나만의 9일 작품을 완성해 보세요.": "汇集每天的学习记录，完成专属于你的 9 天画作。",
      "작품 배경 사진": "作品背景图片",
      "사진 선택": "选择照片",
      "작품 시작일": "作品开始日期",
      "9일 작품 전체 미리보기": "9天作品整体预览",
      "인스타그램 프로필은 최신 게시물이 왼쪽 위에 표시됩니다. 따라서 9일 차가 왼쪽 위, 1일 차가 오른쪽 아래에 배치된 미리보기입니다. 칸을 누르면 해당 날짜의 표지와 상세 리포트를 편집·다운로드할 수 있습니다.": "Instagram 主页会将最新帖子显示在左上角，因此第 9 天位于左上角，第 1 天位于右下角。点击任意格子即可编辑并下载当天的封面与详细报告。",
      "오늘을 휴식일로 표시": "将所选日期设为休息日",
      "새 작품 시작": "开始新作品",
      "오늘의 타일": "今日图块",
      "게시 대기": "待发布",
      "게시 완료": "已发布",
      "1. 표지 이미지": "1. 封面图片",
      "표지 다운로드": "下载封面",
      "2. 상세 공부 리포트": "2. 详细学习报告",
      "리포트 다운로드": "下载报告",
      "두 이미지 다운로드": "下载两张图片",
      "인스타그램 게시 완료 표시": "标记为已发布到 Instagram",
      "이미지는 기기에서 생성됩니다. 자동 게시 기능은 포함되지 않습니다.": "图片在本地设备生成，不包含自动发布功能。",
      "일시정지": "暂停",
      "알람 끄기": "关闭闹铃",
      "시간을 초기화했어요": "已重置时间",
      "시간 버튼을 삭제했어요.": "已删除时间按钮。",
      "1~600분 사이의 시간을 입력해 주세요.": "请输入 1 到 600 分钟之间的时长。",
      "심호흡 건너뛰기": "跳过深呼吸",
      "편안한 속도로 호흡해 보세요.": "请按舒适的节奏呼吸。",
      "심호흡을 마치거나 건너뛴 뒤 모드를 바꿔 주세요.": "请先完成或跳过深呼吸，再切换模式。",
      "심호흡이 일시정지됐어요. 네모 버튼을 다시 누르면 이어서 진행해요.": "深呼吸已暂停。再次点击方形按钮即可继续。",
      "심호흡을 일시정지했어요": "深呼吸已暂停",
      "심호흡을 이어서 진행해요": "继续深呼吸",
      "천천히 4초 동안 숨을 들이마셔 보세요.": "请缓慢吸气 4 秒。",
      "부드럽게 6초 동안 숨을 내쉬어 보세요.": "请轻柔呼气 6 秒。",
      "들이마시기": "吸气",
      "내쉬기": "呼气",
      "초": "秒",
      "이 기기에 저장된 집중 기록과 과목을 모두 초기화할까요?": "要重置此设备上保存的所有专注记录、科目及 Focus Footprint 作品吗？",
      "집중 전 잠깐의 심호흡은 집중력을 최대 60%까지\n향상시킨다는 연구결과가 있어요.": "研究表明，专注前短暂的深呼吸最多可将专注力提升 60%。",
      "'집중 시작' 버튼을 꾹 누르면 잠깐의 심호흡이 가능해요.": "长按“开始专注”按钮即可进行短暂的深呼吸引导。",
      "심호흡하는 도중에 스킵할 수 있어요.": "深呼吸过程中可随时跳过。",
      "좋아요! 첫 5분을 해냈어요. 이 흐름을 이어가세요.": "太棒了！已完成前 5 分钟，继续保持这个节奏。",
      "10분째 집중 중이에요. 아주 잘하고 있어요.": "已专注 10 分钟，表现很棒。",
      "벌써 15분! 당신의 집중이 쌓이고 있어요.": "已经 15 分钟了！你的专注正在不断积累。",
      "20분을 채웠어요. 서두르지 말고 한 걸음씩.": "已满 20 分钟，不急不躁，稳步前进。",
      "30분 달성! 잠깐 어깨를 풀고 다시 집중해요.": "达成 30 分钟！稍微放松一下肩膀再继续专注。",
      "40분째예요. 여기까지 온 자신을 믿어요.": "已到第 40 分钟，相信一路坚持到此的自己。",
      "50분을 해냈어요. 마지막까지 차분하게 가봐요.": "已完成 50 分钟，沉着稳重地坚持到最后吧。",
      "마지막 10분이에요. 지금 페이스면 충분해요.": "最后 10 分钟了，保持现在的节奏就足够了。",
      "한 시간의 집중을 채웠어요. 정말 잘했어요!": "已完成整整一小时专注，做得非常出色！",
      "시작 화면": "启动画面",
      "위로 스와이프하여 시작": "向上滑动开始",
      "집중 설정 및 타이머": "专注设置与计时器"
    }
  };
  Object.assign(translations, dynamicCopy.en, completeTranslations.en);
  Object.assign(extraTranslations.ja, dynamicCopy.ja, completeTranslations.ja);
  Object.assign(extraTranslations.zh, dynamicCopy.zh, completeTranslations.zh);
  let currentLanguage = "ko";
  window.stillGetLanguage = () => currentLanguage;
  const originalTextNodes = new WeakMap();
  const originalAttributes = new WeakMap();
  function translateText(korean) {
    if (currentLanguage === "ko") return korean;
    if (currentLanguage === "en") return translations[korean] || korean;
    return extraTranslations[currentLanguage]?.[korean] || translations[korean] || korean;
  }
  function getSubjectDisplayName(subject) {
    if (!subject) return translateText("기타");
    return subject.id === "other" ? translateText("기타") : subject.name;
  }
  function formatStudyingStatus(subjectId) {
    const subject = state.subjects.find(s => s.id === subjectId);
    const name = getSubjectDisplayName(subject);
    if (currentLanguage === "en") return `Studying ${name}`;
    if (currentLanguage === "ja") return `${name}を勉強中`;
    if (currentLanguage === "zh") return `正在学习 ${name}`;
    return `${name} 공부 중이에요`;
  }
  function formatAddedSubjectToast(name) {
    if (currentLanguage === "en") return `Added "${name}".`;
    if (currentLanguage === "ja") return `「${name}」を追加しました。`;
    if (currentLanguage === "zh") return `已添加科目“${name}”。`;
    return `${name} 과목을 추가했어요.`;
  }
  function formatDeletePresetConfirm(name) {
    if (currentLanguage === "en") return `Delete the '${name}' preset button?`;
    if (currentLanguage === "ja") return `「${name}」の時間ボタンを削除しますか？`;
    if (currentLanguage === "zh") return `要删除“${name}”时长按钮吗？`;
    return `'${name}' 시간 버튼을 삭제할까요?`;
  }
  function formatSoundSelectedToast(sound) {
    const label = translateText(soundNames[sound]);
    if (currentLanguage === "en") return `${label} selected`;
    if (currentLanguage === "ja") return `${label}を選択しました`;
    if (currentLanguage === "zh") return `已选择${label}`;
    return `${label} 선택됨`;
  }
  function formatPresetSessionStatus() {
    const label = selectedPresetCustomName || formatDurationLabel(selectedMinutes);
    return `${label} ${translateText("집중 세션")}`;
  }
  function applyLanguage(lang, persist=true) {
    // Language changes must never reset the user's appearance preference.
    const themeBeforeLanguage = THEMES.includes(document.body.dataset.theme)
      ? document.body.dataset.theme
      : (() => { try { const rawStored = localStorage.getItem(THEME_KEY); const stored = rawStored === "lavender" ? "night" : rawStored; return THEMES.includes(stored) ? stored : "sand"; } catch { return "sand"; } })();
    const chosen = ["ko","en","ja","zh"].includes(lang) ? lang : "ko";
    currentLanguage = chosen;
    document.documentElement.lang = chosen;
    const map = chosen === "en" ? translations : chosen === "ko" ? englishToKorean : extraTranslations[chosen];
    document.querySelectorAll("[data-ko][data-en]").forEach(el => { el.textContent = chosen === "en" ? el.dataset.en : chosen === "ko" ? el.dataset.ko : (extraTranslations[chosen][el.dataset.ko] || el.dataset.ko); });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if(node.parentElement?.closest(".brand-mark, h1, .intro-title, #introGreeting, #introMakerCredit, script, style, [data-ko][data-en], #subjectChoices, #durationRow, #subjectRecords, #timelineLegend, #footprintPhotoName")) return;
      if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
      const source = originalTextNodes.get(node), trimmed = source.trim();
      if (!trimmed) return;
      const translated = chosen === "ko" ? source : (map[trimmed] ? source.replace(trimmed, map[trimmed]) : source);
      node.nodeValue = translated;
    });
    document.querySelectorAll("[placeholder], [aria-label], [title]").forEach(el=>{
      let originals = originalAttributes.get(el);
      if (!originals) { originals = {}; ["placeholder","aria-label","title"].forEach(attr => { if (el.hasAttribute(attr)) originals[attr] = el.getAttribute(attr); }); originalAttributes.set(el, originals); }
      Object.entries(originals).forEach(([attr, source]) => el.setAttribute(attr, chosen === "ko" ? source : (map[source] || source)));
    });
    document.querySelectorAll(".language-option").forEach(button => { const active=button.dataset.language===chosen; button.classList.toggle("active",active); button.setAttribute("aria-pressed",String(active)); });
    document.querySelectorAll(".time-add-btn").forEach(button => { const mins = Number(button.dataset.addMinutes); button.textContent = mins === 60 ? `＋${translateText("1시간")}` : `＋${mins}${translateText("분")}`; });
    const clearDurationBtn = $("clearDurationBtn");
    if (clearDurationBtn) clearDurationBtn.textContent = translateText("시간 초기화");
    updateDurationTotal();
    if (typeof syncModeDurationVisibility === "function") syncModeDurationVisibility();
    if ($("sessionLabel")) $("sessionLabel").textContent = translateText(mode === "stopwatch" ? "스톱워치" : "집중 세션");
    if ($("startText")) {
      $("startText").textContent = breathingStartedAt !== null || breathingPaused
        ? translateText("심호흡 건너뛰기")
        : timerInterval !== null
          ? translateText("일시정지")
          : translateText(mode === "timer" ? "집중 시작" : "스톱워치 시작");
    }
    if ($("resetBtn")) $("resetBtn").setAttribute("aria-label", translateText(mode === "timer" ? "타이머 초기화" : "스톱워치 초기화"));
    if ($("timerStatus")) $("timerStatus").textContent = typeof lastStatusFormatter === "function" ? lastStatusFormatter() : translateText(lastStatusText);
    const idleTipMode = mode === "timer" && breathingStartedAt === null && !breathingPaused && !sessionActive && timerInterval === null;
    if ($("moonCaption")) {
      if (idleTipMode) $("moonCaption").textContent = translateText(idleBreathingTips[idleTipIndex]);
      else if (lastMoonCaption) $("moonCaption").textContent = translateText(lastMoonCaption);
    }
    if (breathingPaused && $("breathMessage")) {
      $("breathMessage").textContent = translateText("심호흡이 일시정지됐어요. 네모 버튼을 다시 누르면 이어서 진행해요.");
    } else if (breathingStartedAt !== null) {
      updateBreathing();
    }
    if (timerAlarmControl) {
      const alarmLabel = timerAlarmControl.querySelector("span");
      const alarmStop = timerAlarmControl.querySelector(".timer-alarm-stop");
      if (alarmLabel) alarmLabel.textContent = translateText("집중 시간이 끝났어요");
      if (alarmStop) alarmStop.textContent = translateText("알람 끄기");
    }
    if (typeof renderDurationPresets === "function") renderDurationPresets();
    if (typeof renderSubjectSelect === "function") renderSubjectSelect();
    if (typeof updateStats === "function") updateStats();
    if (typeof updateSoundUi === "function") updateSoundUi();
    if (typeof window.stillUpdateFocusFit === "function") requestAnimationFrame(window.stillUpdateFocusFit);
    if(persist) {
      try{localStorage.setItem(LANGUAGE_KEY,chosen)}catch{}
      const languageChangedMessages = {
        ko: "언어를 한국어로 변경했어요.",
        en: "Language changed to English.",
        ja: "言語を日本語に変更しました。",
        zh: "已将语言更改为中文。"
      };
      if (typeof showToast === "function") showToast(languageChangedMessages[chosen] || languageChangedMessages.ko);
    }
    window.dispatchEvent(new CustomEvent("still:language-change", { detail: { language: chosen } }));
    // Re-apply the exact theme that was active before translating the interface.
    // This also repairs any stale theme button/body state without falling back to Sage.
    if (typeof applyTheme === "function") applyTheme(themeBeforeLanguage, false, true);
  }

  const STORAGE_KEY = "still-focus-data-v1";
  const SUBJECT_STORAGE_KEY = "still-focus-subject-data-v2";
  const THEME_KEY = "still-focus-theme-v1";
  const LEGACY_PRESET_KEY = "still-focus-custom-presets-v1";
  const PRESET_KEY = "still-focus-presets-v2";
  const DEFAULT_PRESET_MINUTES = [5, 10, 30, 60];
  const soundNames = { rain: "빗소리", airplane: "비행기", library: "도서관", white: "화이트 노이즈" };
  // Each scene uses its own layered sound design rather than applying one filter to the same noise.
  const soundConfig = {
    rain: { gain: 0.72 }, airplane: { gain: 0.78 }, library: { gain: 0.58 }, white: { gain: 0.52 }
  };
  const THEMES = ["sage", "night", "ocean", "sand"];
  const defaultState = () => ({ totalMinutes: 0, sessions: 0, days: {}, dailySeconds: {}, subjectDays: {}, timeSegments: [], subjects: [{ id: "other", name: "기타" }], lastCompletedDate: null });
  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SUBJECT_STORAGE_KEY) || localStorage.getItem(STORAGE_KEY) || "{}");
      const base = defaultState();
      const merged = { ...base, ...parsed };
      merged.days = parsed.days || {};
      merged.dailySeconds = parsed.dailySeconds || Object.fromEntries(Object.entries(merged.days).map(([day, mins]) => [day, Number(mins || 0) * 60]));
      merged.subjectDays = parsed.subjectDays || {};
      merged.timeSegments = Array.isArray(parsed.timeSegments) ? parsed.timeSegments : [];
      merged.subjects = Array.isArray(parsed.subjects) && parsed.subjects.length ? parsed.subjects : base.subjects;
      return merged;
    } catch { return defaultState(); }
  }
  let state = loadState();
  let mode = "timer";
  let selectedMinutes = 0;
  let selectedPresetLabel = "0분";
  let selectedPresetCustomName = "";
  function normalizeDurationPresets(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const cleaned = [];
    list.forEach(item => {
      if (!item || typeof item.name !== "string") return;
      const mins = Number(item.minutes);
      if (!Number.isInteger(mins) || mins < 1 || mins > 600) return;
      const name = item.name.trim() || `${mins}분`;
      const key = `${mins}::${name}`;
      if (seen.has(key)) return;
      seen.add(key);
      cleaned.push({ name, minutes: mins });
    });
    return cleaned.sort((a, b) => {
      if (a.minutes !== b.minutes) return a.minutes - b.minutes;
      const aUnnamed = a.name === `${a.minutes}분`;
      const bUnnamed = b.name === `${b.minutes}분`;
      if (aUnnamed !== bUnnamed) return aUnnamed ? -1 : 1;
      return a.name.localeCompare(b.name, "ko");
    });
  }
  function loadDurationPresets() {
    try {
      const storedV2 = localStorage.getItem(PRESET_KEY);
      if (storedV2 !== null) {
        return normalizeDurationPresets(JSON.parse(storedV2));
      }
      const defaults = DEFAULT_PRESET_MINUTES.map(minutes => ({ name: `${minutes}분`, minutes }));
      const legacyRaw = localStorage.getItem(LEGACY_PRESET_KEY);
      const legacy = legacyRaw ? JSON.parse(legacyRaw) : [];
      const merged = normalizeDurationPresets([...defaults, ...(Array.isArray(legacy) ? legacy : [])]);
      localStorage.setItem(PRESET_KEY, JSON.stringify(merged));
      return merged;
    } catch {
      return DEFAULT_PRESET_MINUTES.map(minutes => ({ name: `${minutes}분`, minutes }));
    }
  }
  let customPresets = loadDurationPresets();
  function saveDurationPresets() {
    customPresets = normalizeDurationPresets(customPresets);
    try { localStorage.setItem(PRESET_KEY, JSON.stringify(customPresets)); } catch {}
  }
  let remainingSeconds = 0;
  let stopwatchBaseSeconds = 0;
  let stopwatchStartedAt = null;
  let timerInterval = null;
  let breathingInterval = null;
  let breathingStartedAt = null;
  let breathingElapsedMs = 0;
  let breathingPaused = false;
  let breathingMessageTimeout = null;
  let homeCaptionInterval = null;
  let homeCaptionFadeTimeout = null;
  let endAt = null;
  let sessionActive = false;
  let sessionSubjectId = null;
  let lastTrackedElapsed = 0;
  let sessionLedger = [];
  let segmentSequence = 0;
  const SOUND_KEY = "still-focus-sound-v1";
  let audioCtx = null, sourceNode = null, filterNode = null, gainNode = null;
  let soundOn = false;
  let soundLoading = false;
  let rainUsingFallback = false;
  let soundRequestId = 0;
  function loadSoundPrefs() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SOUND_KEY) || "{}");
      const sound = Object.prototype.hasOwnProperty.call(soundNames, parsed.sound) ? parsed.sound : "rain";
      const rawVolume = Number(parsed.volume);
      const volume = Number.isFinite(rawVolume) ? Math.min(100, Math.max(0, Math.round(rawVolume))) : 35;
      const autoPlayWithTimer = typeof parsed.autoPlayWithTimer === "boolean" ? parsed.autoPlayWithTimer : true;
      return { sound, volume, autoPlayWithTimer };
    } catch {
      return { sound: "rain", volume: 35, autoPlayWithTimer: true };
    }
  }
  let soundPrefs = loadSoundPrefs();
  let selectedSound = soundPrefs.sound;
  let lastNonZeroVolume = soundPrefs.volume > 0 ? soundPrefs.volume : 35;
  function saveSoundPrefs() {
    try {
      localStorage.setItem(SOUND_KEY, JSON.stringify({
        sound: selectedSound,
        volume: soundPrefs.volume,
        autoPlayWithTimer: soundPrefs.autoPlayWithTimer
      }));
    } catch {}
  }
  // Real field-recorded rain. Instead of replaying the same short clip in order,
  // stitch randomized sections together with overlap fades. A rolling look-ahead
  // keeps the audio timeline filled even when browser timers are briefly delayed.
  const rainRecordingUrl = "https://rjzledhnojofyyjtvrzq.supabase.co/storage/v1/object/public/sounds/yt_6cv_Y425UlA_calming_rain_sounds.mp3";
  let rainBufferPromise = null, rainBuffer = null, rainSource = null, rainGain = null;
  let rainSources = [], rainSchedulerTimer = null, rainScheduledUntil = 0;
  const rainCrossfadeSeconds = 2.2;
  const rainLookAheadSeconds = 100;
  async function loadRainBuffer() {
    if (rainBuffer) return rainBuffer;
    if (!rainBufferPromise) rainBufferPromise = (async () => {
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 9000) : null;
      try {
        const response = await fetch(rainRecordingUrl, controller ? { signal: controller.signal } : undefined);
        if (!response.ok) throw new Error("빗소리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.");
        rainBuffer = await audioCtx.decodeAudioData(await response.arrayBuffer());
        return rainBuffer;
      } finally {
        if (timeoutId !== null) clearTimeout(timeoutId);
      }
    })();
    try { return await rainBufferPromise; } catch (err) { rainBufferPromise = null; throw err; }
  }
  function scheduleRainSections() {
    if (!audioCtx || !rainBuffer || !rainGain || !soundOn || selectedSound !== "rain" || rainUsingFallback) return;
    const now = audioCtx.currentTime;
    if (rainScheduledUntil < now) rainScheduledUntil = now + 0.04;
    const duration = rainBuffer.duration;
    const overlap = Math.min(rainCrossfadeSeconds, Math.max(0.25, duration / 8));
    // Fill a rolling window with differently chosen portions of the real recording.
    while (rainScheduledUntil < now + rainLookAheadSeconds) {
      const sectionLength = Math.min(18 + Math.random() * 16, Math.max(4, duration - 0.2));
      const maxOffset = Math.max(0, duration - sectionLength);
      const offset = Math.random() * maxOffset;
      const when = Math.max(now + 0.04, rainScheduledUntil || now + 0.04);
      const source = audioCtx.createBufferSource();
      const sectionGain = audioCtx.createGain();
      source.buffer = rainBuffer;
      source.connect(sectionGain); sectionGain.connect(rainGain);
      const fade = Math.min(overlap, sectionLength / 3);
      sectionGain.gain.setValueAtTime(0, when);
      sectionGain.gain.linearRampToValueAtTime(1, when + fade);
      sectionGain.gain.setValueAtTime(1, when + sectionLength - fade);
      sectionGain.gain.linearRampToValueAtTime(0, when + sectionLength);
      source.start(when, offset, sectionLength);
      source.stop(when + sectionLength + 0.03);
      rainSources.push(source);
      source.onended = () => { rainSources = rainSources.filter(item => item !== source); if (rainSource === source) rainSource = rainSources[0] || null; };
      rainSource = rainSources[0] || source;
      rainScheduledUntil = when + sectionLength - fade;
    }
  }
  function startRainBuffer() {
    rainSources.forEach(source => { try { source.stop(); } catch {} });
    rainSources = []; rainSource = null; rainScheduledUntil = audioCtx.currentTime + 0.04;
    rainGain = audioCtx.createGain(); rainGain.gain.value = 0;
    rainGain.connect(audioCtx.destination);
    scheduleRainSections();
    rainGain.gain.setTargetAtTime((Number($("volumeSlider").value) / 100) * soundConfig.rain.gain, audioCtx.currentTime, 0.2);
    if (rainSchedulerTimer) clearInterval(rainSchedulerTimer);
    rainSchedulerTimer = setInterval(scheduleRainSections, 12000);
  }
  function stopRainBuffer(delay = 0.7) {
    if (rainSchedulerTimer) { clearInterval(rainSchedulerTimer); rainSchedulerTimer = null; }
    const oldSources = [...rainSources];
    rainSources = []; rainSource = null; rainScheduledUntil = 0;
    oldSources.forEach(source => { try { source.stop(audioCtx.currentTime + delay); } catch {} });
  }
  let selectedSubjectId = state.subjects[0]?.id || "other";
  const savedTheme = (() => { try { return localStorage.getItem(THEME_KEY); } catch { return null; } })();

  function saveState() {
    try {
      localStorage.setItem(SUBJECT_STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    window.dispatchEvent(new CustomEvent("still:records-updated"));
  }
  function dateKey(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
  }
  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timeout);
    showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2400);
  }
  function formatDuration(seconds) {
    seconds = Math.max(0, Math.floor(seconds || 0));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const unit = currentLanguage === "ja" ? {h:"時間",m:"分"} : currentLanguage === "zh" ? {h:"小时",m:"分钟"} : currentLanguage === "en" ? {h:" hr",m:" min"} : {h:"시간 ",m:"분"};
    if (hours) return `${hours}${unit.h}${minutes ? ` ${minutes}${unit.m}` : ""}`;
    if (minutes) return `${minutes}${unit.m}`;
    return seconds ? translateText("1분 미만") : `0${unit.m}`;
  }
  function currentElapsedSeconds() {
    if (mode === "timer") return Math.max(0, selectedMinutes * 60 - remainingSeconds);
    if (stopwatchStartedAt !== null) return stopwatchBaseSeconds + Math.floor((Date.now() - stopwatchStartedAt) / 1000);
    return stopwatchBaseSeconds;
  }
  let lastMoonCaption = "";
  function renderMoonPhaseVisual({ progress, litPathId, clipPathId, surfaceClipId, ringId }) {
    const amount = Math.min(1, Math.max(0, progress));
    const radius = 80;
    // Use a circular outer limb and an elliptical inner terminator. The
    // terminator's horizontal radius changes continuously with progress,
    // so the lit region grows from a degenerate sliver instead of appearing
    // as a full-size Bézier shape at the first non-zero frame.
    let phasePath;
    if (amount <= 0) {
      phasePath = "M 80 0 L 80 160 Z";
    } else if (amount >= 1) {
      phasePath = `M 80 0 A ${radius} ${radius} 0 1 1 80 160 A ${radius} ${radius} 0 1 1 80 0 Z`;
    } else {
      // Linear terminator-radius progression avoids the abrupt-looking acceleration near half moon.
      const terminatorRadiusX = Math.max(0.001, radius * Math.abs(1 - 2 * amount));
      const terminatorSweep = amount < 0.5 ? 0 : 1;
      phasePath = `M 80 0 A ${radius} ${radius} 0 0 1 80 160 A ${terminatorRadiusX.toFixed(4)} ${radius} 0 0 ${terminatorSweep} 80 0 Z`;
    }
    const litPath = $(litPathId);
    const clipPath = $(clipPathId);
    // Mirror the current illumination horizontally (Y-axis symmetry) while preserving its 45-degree orientation.
    const rotation = "translate(160 0) scale(-1 1) rotate(25 80 80)";
    if (litPath) {
      litPath.setAttribute("d", phasePath);
      litPath.setAttribute("transform", rotation);
      litPath.setAttribute("clip-path", `url(#${surfaceClipId})`);
      litPath.setAttribute("opacity", amount <= 0 ? "0" : "1");
    }
    if (clipPath) {
      clipPath.setAttribute("transform", rotation);
      const clipShape = clipPath.querySelector("path");
      if (clipShape) {
        clipShape.setAttribute("d", phasePath);
        clipShape.removeAttribute("transform");
      }
    }
    const ring = $(ringId);
    if (ring) {
      const circumference = 2 * Math.PI * 73;
      ring.style.strokeDasharray = `${circumference}`;
      ring.style.strokeDashoffset = `${circumference * (1 - amount)}`;
    }
    return amount;
  }
  function updateMoon(progress) {
    const amount = renderMoonPhaseVisual({
      progress,
      litPathId: "moonLitPath",
      clipPathId: "moonLitClip",
      surfaceClipId: "moonSurfaceClip",
      ringId: "timerProgress"
    });
    const isIdle = !sessionActive && timerInterval === null && breathingStartedAt === null && !breathingPaused;
    const captions = isIdle ? "새로운 집중을 시작해요" : amount < 0.04 ? (sessionActive && mode === "timer" ? "초승달처럼 집중이 차오르고 있어요" : "새로운 집중을 시작해요") : amount < 0.38 ? "초승달처럼 집중이 차오르고 있어요" : amount < 0.62 ? "반달을 지나고 있어요" : amount < 0.96 ? "보름달을 향해 가고 있어요" : "보름달처럼 꽉 채웠어요";
    let caption = captions;
    if (mode === "stopwatch") {
      const elapsed = currentElapsedSeconds();
      const cycleSecond = elapsed % 3600;
      const encouragements = [
        [300, "좋아요! 첫 5분을 해냈어요. 이 흐름을 이어가세요."],
        [600, "10분째 집중 중이에요. 아주 잘하고 있어요."],
        [900, "벌써 15분! 당신의 집중이 쌓이고 있어요."],
        [1200, "20분을 채웠어요. 서두르지 말고 한 걸음씩."],
        [1800, "30분 달성! 잠깐 어깨를 풀고 다시 집중해요."],
        [2400, "40분째예요. 여기까지 온 자신을 믿어요."],
        [3000, "50분을 해냈어요. 마지막까지 차분하게 가봐요."],
        [3300, "마지막 10분이에요. 지금 페이스면 충분해요."]
      ];
      const milestone = encouragements.find(([second]) => cycleSecond >= second && cycleSecond < second + 12);
      if (milestone) caption = milestone[1];
      else if (cycleSecond < 12 && elapsed >= 3600) caption = "한 시간의 집중을 채웠어요. 정말 잘했어요!";
    }
    // While the timer is idle, the rotating breathing tips own this caption.
    // Do not let the moon-progress renderer overwrite them with the old moon messages.
    const idleTipMode = mode === "timer" && breathingStartedAt === null && !breathingPaused && !sessionActive && timerInterval === null;
    const translatedCaption = translateText(caption);
    if (!idleTipMode && (caption !== lastMoonCaption || $("moonCaption").textContent !== translatedCaption)) {
      lastMoonCaption = caption;
      $("moonCaption").textContent = translatedCaption;
    }
  }
  function preciseProgress() {
    if (mode === "timer") {
      const totalMs = Math.max(1, selectedMinutes * 60000);
      const remainingMs = endAt !== null ? Math.max(0, endAt - Date.now()) : remainingSeconds * 1000;
      return 1 - Math.min(1, remainingMs / totalMs);
    }
    const elapsedMs = stopwatchStartedAt !== null
      ? stopwatchBaseSeconds * 1000 + Math.max(0, Date.now() - stopwatchStartedAt)
      : stopwatchBaseSeconds * 1000;
    return (elapsedMs % 3600000) / 3600000;
  }
  let visualFrame = null;
  function animateProgress() {
    if (timerInterval === null) { visualFrame = null; return; }
    updateMoon(preciseProgress());
    visualFrame = requestAnimationFrame(animateProgress);
  }
  function startProgressAnimation() {
    if (visualFrame === null) visualFrame = requestAnimationFrame(animateProgress);
  }
  function stopProgressAnimation() {
    if (visualFrame !== null) cancelAnimationFrame(visualFrame);
    visualFrame = null;
  }
  function updateTimerDisplay() {
    let shown;
    if (mode === "timer") {
      remainingSeconds = Math.max(0, remainingSeconds);
      shown = remainingSeconds;
      const mins = Math.floor(shown / 60), secs = shown % 60;
      $("timerDisplay").textContent = `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
      updateMoon(!sessionActive && timerInterval === null && breathingStartedAt === null && !breathingPaused ? 1 : (selectedMinutes > 0 ? (selectedMinutes * 60 - remainingSeconds) / (selectedMinutes * 60) : 0));
    } else {
      shown = currentElapsedSeconds();
      const hours = Math.floor(shown / 3600), mins = Math.floor((shown % 3600) / 60), secs = shown % 60;
      $("timerDisplay").textContent = hours > 0 ? `${String(hours).padStart(2,"0")}:${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}` : `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
      updateMoon(!sessionActive && timerInterval === null && breathingStartedAt === null && !breathingPaused ? 1 : (shown % 3600) / 3600);
    }
    document.title = `${$("timerDisplay").textContent} · still.`;
  }
  let lastStatusText = "집중할 준비가 됐어요";
  let lastStatusFormatter = () => translateText("집중할 준비가 됐어요");
  function updateStatus(textOrFormatter) {
    if (typeof textOrFormatter === "function") {
      lastStatusFormatter = textOrFormatter;
      $("timerStatus").textContent = textOrFormatter();
    } else {
      lastStatusText = textOrFormatter;
      lastStatusFormatter = () => translateText(lastStatusText);
      $("timerStatus").textContent = translateText(textOrFormatter);
    }
  }
  function updateSoundUi() {
    const button = $("soundToggleBtn");
    if (button) {
      button.disabled = soundLoading;
      button.textContent = soundLoading
        ? translateText("불러오는 중...")
        : soundOn ? `Ⅱ ${translateText("사운드 정지")}` : `▶ ${translateText("사운드 재생")}`;
      button.style.color = soundOn ? "var(--theme-accent)" : "";
    }
    if ($("selectedSoundTitle")) $("selectedSoundTitle").textContent = translateText(soundNames[selectedSound]);
    const badge = $("soundStateBadge");
    if (badge) {
      badge.textContent = soundLoading
        ? translateText("불러오는 중...")
        : soundOn
          ? translateText(selectedSound === "rain" && rainUsingFallback ? "재생 중 (기기 생성)" : "재생 중")
          : translateText("대기 중");
      badge.classList.toggle("is-playing", soundOn && !soundLoading);
    }
    $("soundEqualizer")?.classList.toggle("is-playing", soundOn && !soundLoading);
    document.querySelectorAll(".sound-card").forEach(card => card.classList.toggle("selected", card.dataset.sound === selectedSound));
    const slider = $("volumeSlider");
    if (slider && Number(slider.value) !== soundPrefs.volume) slider.value = String(soundPrefs.volume);
    if ($("volumeValue")) $("volumeValue").textContent = `${soundPrefs.volume}%`;
    const muteBtn = $("muteToggleBtn");
    if (muteBtn) {
      const muted = soundPrefs.volume === 0;
      muteBtn.textContent = muted ? "🔇" : "🔊";
      muteBtn.classList.toggle("is-muted", muted);
      muteBtn.setAttribute("aria-pressed", String(muted));
    }
    const autoBtn = $("autoPlaySoundToggle");
    if (autoBtn) {
      autoBtn.classList.toggle("active", soundPrefs.autoPlayWithTimer);
      autoBtn.setAttribute("aria-pressed", String(soundPrefs.autoPlayWithTimer));
      autoBtn.textContent = translateText(soundPrefs.autoPlayWithTimer ? "켜짐" : "꺼짐");
    }
  }
  function ensureDaySubject(day, subjectId) {
    if (!state.subjectDays[day]) state.subjectDays[day] = {};
    if (!state.subjectDays[day][subjectId]) state.subjectDays[day][subjectId] = { timer: 0, stopwatch: 0 };
    return state.subjectDays[day][subjectId];
  }
  function trackElapsed() {
    if (!sessionActive || !sessionSubjectId) return;
    const elapsed = currentElapsedSeconds();
    const delta = Math.max(0, elapsed - lastTrackedElapsed);
    if (!delta) return;
    // Map only actively elapsed seconds onto wall-clock time; paused gaps are excluded.
    const endMs = Date.now();
    let cursor = endMs - delta * 1000;
    let remainingMs = delta * 1000;
    while (remainingMs > 0) {
      const cursorDate = new Date(cursor);
      const day = dateKey(cursorDate);
      const midnight = new Date(cursorDate.getFullYear(), cursorDate.getMonth(), cursorDate.getDate() + 1).getTime();
      const pieceMs = Math.min(remainingMs, midnight - cursor);
      const seconds = pieceMs / 1000;
      const record = ensureDaySubject(day, sessionSubjectId);
      record[mode] = (record[mode] || 0) + seconds;
      state.dailySeconds[day] = (state.dailySeconds[day] || 0) + seconds;
      state.days[day] = Math.floor(state.dailySeconds[day] / 60);
      const segment = { id: `seg-${Date.now()}-${++segmentSequence}`, start: cursor, end: cursor + pieceMs, subjectId: sessionSubjectId, mode };
      state.timeSegments.push(segment);
      sessionLedger.push({ day, subjectId: sessionSubjectId, mode, seconds, segmentId: segment.id });
      cursor += pieceMs;
      remainingMs -= pieceMs;
    }
    state.totalMinutes = Math.floor(Object.values(state.dailySeconds).reduce((sum, value) => sum + value, 0) / 60);
    lastTrackedElapsed = elapsed;
    saveState();
    updateStats();
  }
  function rollbackTrackedSession() {
    for (const item of sessionLedger) {
      state.timeSegments = (state.timeSegments || []).filter(segment => segment.id !== item.segmentId);
      const record = state.subjectDays[item.day]?.[item.subjectId];
      if (record) {
        record[item.mode] = Math.max(0, (record[item.mode] || 0) - item.seconds);
        if (!record.timer && !record.stopwatch) delete state.subjectDays[item.day][item.subjectId];
      }
      state.dailySeconds[item.day] = Math.max(0, (state.dailySeconds[item.day] || 0) - item.seconds);
      if (!state.dailySeconds[item.day]) { delete state.dailySeconds[item.day]; delete state.days[item.day]; }
      else state.days[item.day] = Math.floor(state.dailySeconds[item.day] / 60);
    }
    state.totalMinutes = Math.floor(Object.values(state.dailySeconds).reduce((sum, value) => sum + value, 0) / 60);
    sessionLedger = [];
    saveState(); updateStats(); renderSubjectRecords(); renderStudyTimeline();
  }
  function renderStudyTimeline() {
    const track = $("studyTimeline"), legend = $("timelineLegend");
    if (!track || !legend) return;
    track.innerHTML = ""; legend.innerHTML = "";
    const today = dateKey();
    const dayStart = new Date(); dayStart.setHours(0,0,0,0);
    const startMs = dayStart.getTime(), endMs = startMs + 86400000;
    const segments = (state.timeSegments || []).filter(item => item.end > startMs && item.start < endMs);
    const colors = ["#79b7e5", "#72c6a2", "#d5aa70", "#b39be6", "#df91a7", "#8eb9b2", "#c3c77a"];
    const subjectIds = [...new Set(segments.map(item => item.subjectId))];
    const colorFor = id => colors[Math.max(0, state.subjects.findIndex(subject => subject.id === id)) % colors.length];
    segments.forEach(item => {
      const left = Math.max(0, (item.start - startMs) / 86400000 * 100);
      const right = Math.min(100, (item.end - startMs) / 86400000 * 100);
      const bar = document.createElement("div");
      bar.className = "timeline-segment";
      bar.style.left = `${left}%`; bar.style.width = `${Math.max(0.12, right-left)}%`;
      bar.style.background = colorFor(item.subjectId);
      const subject = state.subjects.find(value => value.id === item.subjectId);
      const label = subject ? (subject.id === "other" ? translateText("기타") : subject.name) : translateText("기타");
      bar.title = `${label} · ${new Date(item.start).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}–${new Date(item.end).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}`;
      track.appendChild(bar);
    });
    if (!segments.length) {
      const empty = document.createElement("span"); empty.className = "timeline-empty"; empty.textContent = translateText("아직 오늘의 공부 기록이 없어요."); track.appendChild(empty);
    }
    subjectIds.forEach(id => {
      const subject = state.subjects.find(value => value.id === id);
      const item = document.createElement("span"); item.className = "timeline-legend-item";
      const dot = document.createElement("i"); dot.style.background = colorFor(id);
      const name = document.createElement("span"); name.textContent = subject ? (subject.id === "other" ? translateText("기타") : subject.name) : translateText("기타");
      item.append(dot,name); legend.appendChild(item);
    });
  }
  function updateStats() {
    const today = dateKey();
    const seconds = state.dailySeconds[today] || 0;
    $("todayMinutes").textContent = formatDuration(seconds);
    $("sessionCount").textContent = `${state.sessions || 0}${currentLanguage === "en" ? " sessions" : currentLanguage === "ja" ? "回" : currentLanguage === "zh" ? "次" : "회"}`;
    let streak = 0;
    const cursor = new Date();
    if (!(state.dailySeconds[today] > 0)) cursor.setDate(cursor.getDate() - 1);
    while ((state.dailySeconds[dateKey(cursor)] || 0) > 0 && streak < 3660) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    $("streakCount").textContent = `${streak}${currentLanguage === "en" ? " days" : currentLanguage === "ja" ? "日" : currentLanguage === "zh" ? "天" : "일"}`;
    const dateLocale = {ko:"ko-KR", en:"en-US", ja:"ja-JP", zh:"zh-CN"}[currentLanguage] || "ko-KR";
    $("todayLabel").textContent = new Date().toLocaleDateString(dateLocale, { month: "long", day: "numeric" });
    $("todayMinutes").setAttribute("aria-label", translateText("오늘 집중"));
    $("sessionCount").setAttribute("aria-label", translateText("완료 세션"));
    $("streakCount").setAttribute("aria-label", translateText("연속 기록"));
    document.querySelectorAll("[data-screen='records'] .section-heading h3")[0].textContent = translateText("오늘의 기록");
    document.querySelectorAll("[data-screen='records'] .stats-grid .stat-card .muted").forEach((el, i) => { el.textContent = translateText(["오늘 집중", "완료 세션", "연속 기록"][i]); });
    const recordsTitle = document.querySelector("[data-screen='records'] .records-title strong");
    const recordsToday = document.querySelector("[data-screen='records'] .records-title .tiny");
    if (recordsTitle) recordsTitle.textContent = translateText("과목별 누적");
    if (recordsToday) recordsToday.textContent = translateText("오늘 기록");
    renderSubjectRecords();
    renderStudyTimeline();
  }
  function renderSubjectSelect() {
    const select = $("subjectSelect");
    const choices = $("subjectChoices");
    select.innerHTML = "";
    choices.innerHTML = "";
    state.subjects.forEach(subject => {
      const option = document.createElement("option");
      option.value = subject.id;
      option.textContent = subject.id === "other" ? translateText("기타") : subject.name;
      select.appendChild(option);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "subject-choice" + (subject.id === selectedSubjectId ? " active" : "");
      button.textContent = subject.id === "other" ? translateText("기타") : subject.name;
      button.setAttribute("aria-pressed", String(subject.id === selectedSubjectId));
      button.disabled = false;
      button.addEventListener("click", () => {
        // A subject can be changed at any time. Close the current subject's
        // elapsed segment first, then continue the same focus session under
        // the newly selected subject.
        if (selectedSubjectId === subject.id && (!sessionActive || sessionSubjectId === subject.id)) return;
        if (sessionActive) {
          trackElapsed();
          sessionSubjectId = subject.id;
          lastTrackedElapsed = currentElapsedSeconds();
        }
        selectedSubjectId = subject.id;
        select.value = subject.id;
        renderSubjectSelect();
        if (sessionActive) updateStatus(() => formatStudyingStatus(subject.id));
      });
      choices.appendChild(button);
    });
    if (!state.subjects.some(subject => subject.id === selectedSubjectId)) selectedSubjectId = state.subjects[0]?.id || "other";
    select.value = selectedSubjectId;
    select.disabled = false;
    $("addSubjectBtn").disabled = false;
    if (typeof window.stillUpdateFocusFit === "function") requestAnimationFrame(window.stillUpdateFocusFit);
  }
  function renderSubjectRecords() {
    const wrap = $("subjectRecords");
    const today = state.subjectDays[dateKey()] || {};
    const rows = state.subjects.map(subject => {
      const record = today[subject.id] || { timer: 0, stopwatch: 0 };
      const total = (record.timer || 0) + (record.stopwatch || 0);
      return { subject, record, total };
    }).filter(row => row.total > 0).sort((a,b) => b.total - a.total);
    wrap.innerHTML = "";
    if (!rows.length) {
      const p = document.createElement("p"); p.className = "empty-record muted"; p.textContent = translateText("아직 기록이 없어요. 첫 집중을 시작해 보세요."); wrap.appendChild(p); return;
    }
    rows.forEach(({ subject, record, total }) => {
      const row = document.createElement("div"); row.className = "subject-record-row";
      const info = document.createElement("div"); info.className = "subject-record-info";
      const name = document.createElement("strong"); name.textContent = subject.id === "other" ? translateText("기타") : subject.name;
      const detail = document.createElement("span"); detail.className = "tiny muted";
      detail.textContent = `${translateText("타이머")} ${formatDuration(record.timer)} · ${translateText("스톱워치")} ${formatDuration(record.stopwatch)}`;
      info.append(name, detail);
      const amount = document.createElement("strong"); amount.className = "subject-record-time"; amount.textContent = formatDuration(total);
      row.append(info, amount); wrap.appendChild(row);
    });
  }
  let breathingAnimFrame = null;
  function breathingMoonProgress(elapsed) {
    const withinCycle = elapsed % 10000;
    if (withinCycle < 4000) {
      const t = withinCycle / 4000;
      return 0.5 - 0.5 * Math.cos(Math.PI * t);
    }
    const t = (withinCycle - 4000) / 6000;
    return 0.5 + 0.5 * Math.cos(Math.PI * t);
  }
  function renderBreathingMoonAt(elapsed) {
    renderMoonPhaseVisual({
      progress: breathingMoonProgress(elapsed),
      litPathId: "moonLitPath",
      clipPathId: "moonLitClip",
      surfaceClipId: "moonSurfaceClip",
      ringId: "timerProgress"
    });
  }
  function startBreathingAnimation() {
    if (breathingAnimFrame !== null) return;
    const step = () => {
      if (breathingStartedAt === null || breathingPaused) {
        breathingAnimFrame = null;
        return;
      }
      const elapsed = Math.min(30000, breathingElapsedMs + (Date.now() - breathingStartedAt));
      renderBreathingMoonAt(elapsed);
      if (elapsed < 30000) breathingAnimFrame = requestAnimationFrame(step);
      else breathingAnimFrame = null;
    };
    breathingAnimFrame = requestAnimationFrame(step);
  }
  function stopBreathingAnimation() {
    if (breathingAnimFrame !== null) cancelAnimationFrame(breathingAnimFrame);
    breathingAnimFrame = null;
  }
  function stopBreathing() {
    stopBreathingAnimation();
    if (breathingInterval !== null) clearInterval(breathingInterval);
    breathingInterval = null;
    breathingStartedAt = null;
    breathingElapsedMs = 0;
    breathingPaused = false;
    if (breathingMessageTimeout !== null) clearTimeout(breathingMessageTimeout);
    breathingMessageTimeout = null;
    $("moonStage").classList.remove("breathing-active");
    $("timerDisplay").classList.remove("breathing-countdown");
    $("breathMessage").hidden = true;
    $("startText").textContent = translateText(mode === "timer" ? "집중 시작" : "스톱워치 시작");
    $("startIcon").textContent = "▶";
  }
  function stopClockOnly() {
    if (timerInterval !== null) clearInterval(timerInterval);
    timerInterval = null;
    stopProgressAnimation();
    endAt = null;
    stopwatchStartedAt = null;
    $("startText").textContent = translateText(mode === "timer" ? "집중 시작" : "스톱워치 시작");
    $("startIcon").textContent = "▶";
    $("subjectSelect").disabled = false;
  }
  function resetTimer() {
    if (breathingStartedAt !== null || breathingPaused) stopBreathing();
    if (timerInterval !== null) { tick(); stopClockOnly(); }
    sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0; $("subjectSelect").disabled = false;
    if (mode === "timer") remainingSeconds = selectedMinutes * 60;
    else stopwatchBaseSeconds = 0;
    lastMoonCaption = "";
    updateTimerDisplay(); updateStatus("시간을 초기화했어요");
    if (mode === "timer") startIdleCaptionRotation();
  }
  let timerAlarmActive = false;
  let timerAlarmLoopTimeout = null;
  let timerAlarmNodes = [];
  let timerAlarmControl = null;

  function stopTimerAlarm() {
    timerAlarmActive = false;
    if (timerAlarmLoopTimeout !== null) clearTimeout(timerAlarmLoopTimeout);
    timerAlarmLoopTimeout = null;
    const now = audioCtx ? audioCtx.currentTime : 0;
    timerAlarmNodes.forEach(({ osc, gain }) => {
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0.0001, now, 0.025);
        osc.stop(now + 0.12);
      } catch (_) {}
    });
    timerAlarmNodes = [];
    if (timerAlarmControl) timerAlarmControl.remove();
    timerAlarmControl = null;
  }

  function showTimerAlarmControl() {
    if (timerAlarmControl) return;
    timerAlarmControl = document.createElement("div");
    timerAlarmControl.className = "timer-alarm-control";
    timerAlarmControl.setAttribute("role", "alertdialog");
    timerAlarmControl.setAttribute("aria-live", "assertive");
    const label = document.createElement("span");
    label.textContent = translateText("집중 시간이 끝났어요");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "timer-alarm-stop";
    button.textContent = translateText("알람 끄기");
    button.addEventListener("click", stopTimerAlarm);
    timerAlarmControl.append(label, button);
    document.body.appendChild(timerAlarmControl);
  }

  function playTimerAlarm() {
    // E5-G5-B5(2 beats)-C6-B5(2)-G5-B5(2)-E5-G5-B5(2)-C6-B5(2)-G5-E5(2)
    // The melody repeats until the user presses the stop-alarm button.
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      const ctx = audioCtx;
      timerAlarmActive = true;
      showTimerAlarmControl();
      const beat = 0.22;
      const melody = [
        [659.25, 1], // E5
        [783.99, 1], // G5
        [987.77, 2], // B5
        [1046.50, 1], // C6
        [987.77, 2], // B5
        [783.99, 1], // G5
        [987.77, 2], // B5
        [659.25, 1], // E5
        [783.99, 1], // G5
        [987.77, 2], // B5
        [1046.50, 1], // C6
        [987.77, 2], // B5
        [783.99, 1], // G5
        [659.25, 2]  // E5
      ];
      const ring = () => {
        if (!timerAlarmActive) return;
        const now = ctx.currentTime;
        let offset = 0;
        melody.forEach(([frequency, beats]) => {
          const start = now + offset;
          const duration = beat * beats;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(frequency, start);
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
          gain.gain.setValueAtTime(0.16, start + Math.max(0.025, duration - 0.045));
          gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(start); osc.stop(start + duration + 0.015);
          timerAlarmNodes.push({ osc, gain });
          osc.onended = () => { timerAlarmNodes = timerAlarmNodes.filter(node => node.osc !== osc); };
          offset += duration;
        });
        timerAlarmLoopTimeout = setTimeout(() => {
          timerAlarmNodes = timerAlarmNodes.filter(({ osc }) => osc.stopTime === undefined);
          ring();
        }, offset * 1000);
      };
      if (ctx.state === "suspended") ctx.resume().then(ring).catch(() => {});
      else ring();
    } catch (err) { console.warn("타이머 알람을 재생하지 못했어요.", err); }
  }
  function completeSession(announce = true) {
    const timerNaturallyFinished = mode === "timer" && remainingSeconds <= 0;
    trackElapsed();
    stopClockOnly(); stopSound();
    if (timerNaturallyFinished) playTimerAlarm();
    if (sessionActive && currentElapsedSeconds() >= 0) state.sessions = (state.sessions || 0) + 1;
    saveState(); updateStats();
    sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0; $("subjectSelect").disabled = false;
    if (mode === "timer") remainingSeconds = 0;
    else stopwatchBaseSeconds = 0;
    lastMoonCaption = "";
    updateTimerDisplay(); updateStatus("세션 완료! 잘했어요 🎉");
    if (mode === "timer") startIdleCaptionRotation();
    if (announce) showToast(translateText("공부 시간을 과목 기록에 저장했어요."));
  }
  function tick() {
    if (endAt !== null && mode === "timer") remainingSeconds = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    trackElapsed();
    updateTimerDisplay();
    if (mode === "timer" && endAt !== null && remainingSeconds <= 0) completeSession(true);
  }
  function startActualTimer() {
    stopBreathing();
    stopIdleCaptionRotation();
    lastMoonCaption = "";
    if (!sessionActive) { sessionActive = true; sessionSubjectId = selectedSubjectId; lastTrackedElapsed = currentElapsedSeconds(); sessionLedger = []; }
    else lastTrackedElapsed = currentElapsedSeconds();
    if (mode === "timer") {
      if (remainingSeconds <= 0) remainingSeconds = selectedMinutes * 60;
      endAt = Date.now() + remainingSeconds * 1000;
    } else stopwatchStartedAt = Date.now();
    $("startText").textContent = translateText("일시정지"); $("startIcon").textContent = "Ⅱ";
    $("subjectSelect").disabled = false;
    updateStatus(() => formatStudyingStatus(sessionSubjectId));
    timerInterval = setInterval(tick, 250);
    startProgressAnimation();
    if (!soundOn && soundPrefs.autoPlayWithTimer) startSound();
    tick();
  }
  function finishBreathingEarly() {
    if (breathingStartedAt === null && !breathingPaused) return;
    startActualTimer();
  }
  function updateBreathing() {
    if (breathingStartedAt === null) return;
    const elapsed = Math.min(30000, breathingElapsedMs + (breathingPaused ? 0 : Date.now() - breathingStartedAt));
    if (elapsed >= 30000) { startActualTimer(); return; }
    const cycle = Math.min(2, Math.floor(elapsed / 10000));
    const withinCycle = elapsed - cycle * 10000;
    const inhale = withinCycle < 4000;
    const phaseElapsed = inhale ? withinCycle : withinCycle - 4000;
    const phaseRemaining = Math.max(1, Math.ceil(((inhale ? 4000 : 6000) - phaseElapsed) / 1000));
    $("timerDisplay").textContent = `0${phaseRemaining}`;
    $("timerDisplay").classList.add("breathing-countdown");
    $("breathMessage").textContent = `${cycle + 1} / 3 · ${translateText(inhale ? "천천히 4초 동안 숨을 들이마셔 보세요." : "부드럽게 6초 동안 숨을 내쉬어 보세요.")}`;
    document.title = `${phaseRemaining}${translateText("초")} · ${translateText(inhale ? "들이마시기" : "내쉬기")} · still.`;
  }
  function startBreathingMode() {
    if (mode !== "timer" || timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) return;
    if (selectedMinutes <= 0) { showToast(translateText("먼저 시간 추가 버튼으로 집중 시간을 선택해 주세요.")); return; }
    stopIdleCaptionRotation();
    lastMoonCaption = "";
    breathingElapsedMs = 0;
    breathingPaused = false;
    breathingStartedAt = Date.now();
    $("moonStage").classList.add("breathing-active");
    $("breathMessage").hidden = false;
    $("timerDisplay").classList.add("breathing-countdown");
    $("startText").textContent = translateText("심호흡 건너뛰기");
    $("startIcon").textContent = "↠";
    updateBreathing();
    renderBreathingMoonAt(0);
    startBreathingAnimation();
    breathingInterval = setInterval(updateBreathing, 100);
    updateStatus("편안한 속도로 호흡해 보세요.");
  }
  function startTimer() {
    if (breathingStartedAt !== null || breathingPaused) { finishBreathingEarly(); return; }
    if (timerInterval !== null) {
      tick();
      if (mode === "stopwatch") stopwatchBaseSeconds = currentElapsedSeconds();
      stopClockOnly(); updateTimerDisplay(); updateStatus("일시정지했어요");
      return;
    }
    if (mode === "timer" && selectedMinutes <= 0) { showToast(translateText("먼저 시간 추가 버튼으로 집중 시간을 선택해 주세요.")); return; }
    startActualTimer();
  }
  function finishSession() {
    if (timerInterval !== null) tick();
    if (!sessionActive) return;
    const elapsed = currentElapsedSeconds();
    if (elapsed <= 30) {
      rollbackTrackedSession();
      stopClockOnly(); stopSound(); sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0;
      if (mode === "timer") remainingSeconds = selectedMinutes * 60; else stopwatchBaseSeconds = 0;
      lastMoonCaption = "";
      updateTimerDisplay(); updateStatus("세션을 종료했어요");
      if (mode === "timer") startIdleCaptionRotation();
      showToast(translateText("30초 이하의 기록은 저장하지 않았어요.")); return;
    }
    trackElapsed(); stopClockOnly(); stopSound();
    state.sessions = (state.sessions || 0) + 1; saveState(); updateStats();
    sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0; sessionLedger = [];
    if (mode === "timer") remainingSeconds = selectedMinutes * 60; else stopwatchBaseSeconds = 0;
    lastMoonCaption = "";
    updateTimerDisplay(); updateStatus("세션을 기록했어요");
    if (mode === "timer") startIdleCaptionRotation();
    showToast(translateText("공부 시간을 저장했어요. 잘했어요!"));
  }
  function syncModeDurationVisibility() {
    const wrap = $("durationControlsWrap");
    if (!wrap) return;
    const isTimer = mode === "timer";
    wrap.classList.toggle("is-stopwatch-hidden", !isTimer);
    wrap.setAttribute("aria-hidden", String(!isTimer));
    wrap.querySelectorAll("button, input").forEach(el => { el.disabled = !isTimer; });
  }
  function setMode(nextMode) {
    if (breathingStartedAt !== null || breathingPaused) { showToast(translateText("심호흡을 마치거나 건너뛴 뒤 모드를 바꿔 주세요.")); return; }
    if (timerInterval !== null) { showToast(translateText("모드를 바꾸려면 먼저 일시정지해 주세요.")); return; }
    if (sessionActive) { showToast(translateText("진행 중인 세션을 먼저 종료하거나 초기화해 주세요.")); return; }
    const prevMode = mode;
    mode = nextMode;
    $("timerModeBtn").classList.toggle("active", mode === "timer");
    $("stopwatchModeBtn").classList.toggle("active", mode === "stopwatch");
    $("timerModeBtn").setAttribute("aria-pressed", String(mode === "timer"));
    $("stopwatchModeBtn").setAttribute("aria-pressed", String(mode === "stopwatch"));
    syncModeDurationVisibility();
    $("sessionLabel").textContent = translateText(mode === "timer" ? "집중 세션" : "스톱워치");
    $("startText").textContent = translateText(mode === "timer" ? "집중 시작" : "스톱워치 시작");
    $("resetBtn").setAttribute("aria-label", translateText(mode === "timer" ? "타이머 초기화" : "스톱워치 초기화"));
    if (mode === "stopwatch") stopIdleCaptionRotation();
    resetTimer(); updateStatus(mode === "timer" ? "집중할 준비가 됐어요" : "스톱워치 준비 완료");
    if (mode === "timer" && prevMode !== "timer") {
      lastMoonCaption = "";
      startIdleCaptionRotation();
    }
  }
  function makeNoiseBuffer(ctx, seconds = 9.7, color = "white") {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let brown = 0, pink0 = 0, pink1 = 0, pink2 = 0;
      for (let i = 0; i < length; i++) {
        const w = Math.random() * 2 - 1;
        brown = (brown + 0.018 * w) / 1.018;
        pink0 = 0.99765 * pink0 + w * 0.0990460;
        pink1 = 0.96300 * pink1 + w * 0.2965164;
        pink2 = 0.57000 * pink2 + w * 1.0526913;
        const pink = (pink0 + pink1 + pink2 + w * 0.1848) * 0.11;
        data[i] = color === "brown" ? brown * 3.2 : color === "pink" ? pink : w * 0.65 + pink * 0.35;
      }
    }
    return buffer;
  }
  function makeLayer(ctx, color, filterType, frequency, q = 0.7, level = 1, loopSeconds = 9.7, extraHighCut = 0) {
    const source = ctx.createBufferSource();
    source.buffer = makeNoiseBuffer(ctx, loopSeconds, color); source.loop = true;
    const filter = ctx.createBiquadFilter(); filter.type = filterType; filter.frequency.value = frequency; filter.Q.value = q;
    let tail = filter;
    if (extraHighCut > 0) {
      const softCut = ctx.createBiquadFilter();
      softCut.type = "lowpass"; softCut.frequency.value = extraHighCut; softCut.Q.value = 0.5;
      filter.connect(softCut);
      tail = softCut;
    }
    const gain = ctx.createGain(); gain.gain.value = level;
    source.connect(filter); tail.connect(gain);
    source.start(); return { source, filter, gain };
  }
  async function ensureAudio() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) throw new Error("이 브라우저는 Web Audio를 지원하지 않아요.");
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      gainNode = audioCtx.createGain(); gainNode.gain.value = 0; gainNode.connect(audioCtx.destination);
      sourceNode = [];
      const add = (...args) => { const layer = makeLayer(audioCtx, ...args); layer.gain.connect(gainNode); sourceNode.push(layer); return layer; };
      // Coprime buffer durations avoid synced 8-second loop seams; stereo channels add spaciousness.
      const rainBed = add("pink", "lowpass", 1950, 0.5, 0.60, 7.3); // rain bed
      const rainDrops = add("white", "bandpass", 3200, 0.8, 0.08, 11.1); // fine droplets
      const rainLow = add("brown", "lowpass", 380, 0.5, 0.22, 13.7);
      const planeLow = add("brown", "lowpass", 185, 0.65, 0.90, 9.7); // cabin/engine rumble
      const planeMid = add("pink", "lowpass", 580, 0.6, 0.26, 11.3);
      const libAir = add("pink", "lowpass", 1150, 0.5, 0.16, 10.9); // distant room tone
      const libHigh = add("white", "lowpass", 3200, 0.5, 0.025, 7.9);
      const whiteWide = add("white", "highpass", 150, 0.5, 0.70, 12.7, 4800);
      // Slow, subtle changes in texture make the loops feel less mechanical.
      const lfo = audioCtx.createOscillator(); const lfoGain = audioCtx.createGain();
      lfo.type = "sine"; lfo.frequency.value = 0.075; lfoGain.gain.value = 0.035;
      lfo.connect(lfoGain); lfoGain.connect(rainDrops.gain.gain); lfo.start();
      sourceNode.sceneLayers = { rainBed, rainDrops, rainLow, planeLow, planeMid, libAir, libHigh, whiteWide };
      sourceNode.lfo = lfo;
    }
    if (audioCtx.state === "suspended") await audioCtx.resume();
  }
  function applyLiveVolume(timeConstant = 0.08) {
    if (!audioCtx || !soundOn) return;
    const volume = soundPrefs.volume / 100;
    if (selectedSound === "rain" && !rainUsingFallback && rainGain) {
      rainGain.gain.setTargetAtTime(volume * soundConfig.rain.gain, audioCtx.currentTime, timeConstant);
    } else if (gainNode) {
      const cfg = soundConfig[selectedSound] || soundConfig.rain;
      gainNode.gain.setTargetAtTime(volume * cfg.gain, audioCtx.currentTime, timeConstant);
    }
  }
  function startSynthesizedScene(sceneKey, volume) {
    if (rainGain && audioCtx) {
      rainGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.12);
      stopRainBuffer(0.7);
    }
    const layers = sourceNode.sceneLayers;
    const scenes = {
      rain: { rainBed: 0.58, rainDrops: 0.13, rainLow: 0.27 },
      airplane: { planeLow: 0.75, planeMid: 0.30 },
      library: { libAir: 0.40, libHigh: 0.055 },
      white: { whiteWide: 0.72 }
    };
    const scene = scenes[sceneKey] || scenes.rain;
    Object.entries(layers).forEach(([name, layer]) => {
      layer.gain.gain.setTargetAtTime(scene[name] || 0, audioCtx.currentTime, 0.22);
    });
    gainNode.gain.setTargetAtTime(volume * (soundConfig[sceneKey] || soundConfig.rain).gain, audioCtx.currentTime, 0.22);
  }
  async function startSound() {
    const reqId = ++soundRequestId;
    try {
      soundLoading = selectedSound === "rain" && !rainBuffer;
      rainUsingFallback = false;
      updateSoundUi();
      await ensureAudio();
      if (reqId !== soundRequestId) return;
      const volume = soundPrefs.volume / 100;
      if (selectedSound === "rain") {
        gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.12);
        try {
          await loadRainBuffer();
          if (reqId !== soundRequestId || selectedSound !== "rain") return;
          rainUsingFallback = false;
          soundLoading = false;
          soundOn = true;
          if (!rainGain || !rainSchedulerTimer) startRainBuffer();
          else rainGain.gain.setTargetAtTime(volume * soundConfig.rain.gain, audioCtx.currentTime, 0.2);
          updateSoundUi();
          return;
        } catch {
          if (reqId !== soundRequestId || selectedSound !== "rain") return;
          rainUsingFallback = true;
          soundLoading = false;
          soundOn = true;
          startSynthesizedScene("rain", volume);
          updateSoundUi();
          showToast(translateText("네트워크 연결이 불안정해 기기에서 생성한 빗소리로 재생해요."));
          return;
        }
      }
      soundLoading = false;
      rainUsingFallback = false;
      soundOn = true;
      startSynthesizedScene(selectedSound, volume);
      updateSoundUi();
    } catch (err) {
      if (reqId !== soundRequestId) return;
      soundLoading = false;
      soundOn = false;
      updateSoundUi();
      showToast(translateText(err?.message || "사운드를 재생하지 못했어요. 다시 눌러 주세요."));
    }
  }
  function stopSound() {
    soundRequestId += 1;
    soundLoading = false;
    rainUsingFallback = false;
    if (audioCtx && gainNode) gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.16);
    if (rainGain && audioCtx) rainGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.16);
    if (audioCtx && rainGain) stopRainBuffer(0.7);
    soundOn = false; updateSoundUi();
  }
  const THEME_PALETTES = {
    sage: {
      vars: {
        "--theme-bg": "#17231f", "--theme-panel": "#202d28", "--theme-panel2": "#293a33",
        "--theme-text": "#f2f5ef", "--theme-muted": "#a3b4a9", "--theme-accent": "#b8e3c8",
        "--theme-accent-dark": "#254337", "--theme-line": "#3a4b41", "--theme-glow": "#31483d",
        "--theme-card": "#202c27", "--theme-selected": "#2b4438", "--theme-chip": "#2e3d34",
        "--theme-dialog": "#202c27", "--theme-border": "#42564a", "--theme-ink": "#17271e",
        "--theme-nebula1": "rgba(92, 145, 119, 0.23)", "--theme-nebula2": "rgba(57, 111, 105, 0.16)",
        "--theme-sky-top": "#31483d"
      },
      nebulaPos: [18, 8, 82, 35],
      moon: { light: ["#F1FFF4", "#78F4DF", "#42BFC6", "#42BFC6"], glow: "#BFFFF4", night: ["#15313A", "#07151E"] }
    },
    night: {
      vars: {
        "--theme-bg": "#0d1323", "--theme-panel": "#151e34", "--theme-panel2": "#1d2945",
        "--theme-text": "#eef3fc", "--theme-muted": "#99a9c8", "--theme-accent": "#c3d6fb",
        "--theme-accent-dark": "#243456", "--theme-line": "#2d3c5e", "--theme-glow": "#1b2949",
        "--theme-card": "#151e34", "--theme-selected": "#223152", "--theme-chip": "#1f2c4a",
        "--theme-dialog": "#151e34", "--theme-border": "#394c76", "--theme-ink": "#0c1428",
        "--theme-nebula1": "rgba(74, 108, 178, 0.24)", "--theme-nebula2": "rgba(42, 68, 128, 0.20)",
        "--theme-sky-top": "#1b2949"
      },
      nebulaPos: [16, 12, 84, 38],
      moon: { light: ["#FFFFFF", "#DCE7FF", "#A2BCEF", "#A2BCEF"], glow: "#EEF4FF", night: ["#17233E", "#080D1B"] }
    },
    ocean: {
      vars: {
        "--theme-bg": "#14232d", "--theme-panel": "#1d303b", "--theme-panel2": "#263d49",
        "--theme-text": "#edf6f8", "--theme-muted": "#9db7c1", "--theme-accent": "#a9dce4",
        "--theme-accent-dark": "#20414a", "--theme-line": "#35505d", "--theme-glow": "#254250",
        "--theme-card": "#1d303b", "--theme-selected": "#24434b", "--theme-chip": "#29414c",
        "--theme-dialog": "#1d303b", "--theme-border": "#3b5c67", "--theme-ink": "#142a31",
        "--theme-nebula1": "rgba(55, 140, 164, 0.24)", "--theme-nebula2": "rgba(41, 96, 133, 0.20)",
        "--theme-sky-top": "#285064"
      },
      nebulaPos: [18, 10, 85, 35],
      moon: { light: ["#FAFEFF", "#B9F0FA", "#70CFE6", "#70CFE6"], glow: "#D9FAFF", night: ["#183541", "#071720"] }
    },
    sand: {
      vars: {
        "--theme-bg": "#2a241c", "--theme-panel": "#373026", "--theme-panel2": "#453b2f",
        "--theme-text": "#fbf4e8", "--theme-muted": "#c0b19c", "--theme-accent": "#e5d1a7",
        "--theme-accent-dark": "#50432d", "--theme-line": "#554936", "--theme-glow": "#4a3d2c",
        "--theme-card": "#373026", "--theme-selected": "#4b402e", "--theme-chip": "#4a3d2d",
        "--theme-dialog": "#373026", "--theme-border": "#65553d", "--theme-ink": "#302718",
        "--theme-nebula1": "rgba(171, 128, 71, 0.23)", "--theme-nebula2": "rgba(126, 91, 49, 0.19)",
        "--theme-sky-top": "#51412d"
      },
      nebulaPos: [18, 10, 84, 36],
      moon: { light: ["#FFFEF5", "#F3DDA5", "#D2A45E", "#D2A45E"], glow: "#FFF2CF", night: ["#393126", "#19150F"] }
    }
  };
  function parseRgba(color) {
    const trimmed = String(color).trim();
    if (trimmed.startsWith("#")) {
      let hex = trimmed.slice(1);
      if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
      const num = parseInt(hex, 16);
      return [(num >> 16) & 255, (num >> 8) & 255, num & 255, 1];
    }
    const match = trimmed.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (match) return [Number(match[1]), Number(match[2]), Number(match[3]), match[4] !== undefined ? Number(match[4]) : 1];
    return [0, 0, 0, 1];
  }
  function formatRgba([r, g, b, a]) {
    const rr = Math.round(r), gg = Math.round(g), bb = Math.round(b);
    if (a >= 0.999) return `#${((1 << 24) + (rr << 16) + (gg << 8) + bb).toString(16).slice(1)}`;
    return `rgba(${rr}, ${gg}, ${bb}, ${a.toFixed(3)})`;
  }
  function lerpRgba(c1, c2, t) {
    const a = parseRgba(c1), b = parseRgba(c2);
    return formatRgba([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t]);
  }
  function cloneThemePalette(palette) {
    return {
      vars: { ...palette.vars },
      nebulaPos: [...palette.nebulaPos],
      moon: { light: [...palette.moon.light], glow: palette.moon.glow, night: [...palette.moon.night] }
    };
  }
  function interpolateThemePalette(from, to, t) {
    const vars = {};
    for (const key of Object.keys(to.vars)) vars[key] = lerpRgba(from.vars[key], to.vars[key], t);
    const nebulaPos = to.nebulaPos.map((val, idx) => from.nebulaPos[idx] + (val - from.nebulaPos[idx]) * t);
    const moon = {
      light: to.moon.light.map((val, idx) => lerpRgba(from.moon.light[idx], val, t)),
      glow: lerpRgba(from.moon.glow, to.moon.glow, t),
      night: to.moon.night.map((val, idx) => lerpRgba(from.moon.night[idx], val, t))
    };
    return { vars, nebulaPos, moon };
  }
  function writeThemeSnapshot(snapshot) {
    const bodyStyle = document.body.style;
    for (const [key, val] of Object.entries(snapshot.vars)) bodyStyle.setProperty(key, val);
    bodyStyle.setProperty("--theme-nebula1-pos", `${snapshot.nebulaPos[0].toFixed(2)}% ${snapshot.nebulaPos[1].toFixed(2)}%`);
    bodyStyle.setProperty("--theme-nebula2-pos", `${snapshot.nebulaPos[2].toFixed(2)}% ${snapshot.nebulaPos[3].toFixed(2)}%`);
    ["#moonDay", "#introMoonDay"].forEach(gradientId => {
      document.querySelectorAll(`${gradientId} stop`).forEach((stop, index) => {
        const color = snapshot.moon.light[index] || snapshot.moon.light[snapshot.moon.light.length - 1];
        if (color) { stop.setAttribute("stop-color", color); stop.style.stopColor = color; }
      });
    });
    ["#moonAtmosphere", "#introMoonAtmosphere"].forEach(gradientId => {
      const atmosphereStops = document.querySelectorAll(`${gradientId} stop`);
      if (atmosphereStops[1]) { atmosphereStops[1].setAttribute("stop-color", snapshot.moon.glow); atmosphereStops[1].style.stopColor = snapshot.moon.glow; }
      if (atmosphereStops[2]) { atmosphereStops[2].setAttribute("stop-color", snapshot.moon.glow); atmosphereStops[2].style.stopColor = snapshot.moon.glow; }
      if (atmosphereStops[3]) { atmosphereStops[3].setAttribute("stop-color", snapshot.moon.night[0]); atmosphereStops[3].style.stopColor = snapshot.moon.night[0]; }
    });
    const nightStops = document.querySelectorAll("#moonNight stop");
    nightStops.forEach((stop, index) => {
      if (snapshot.moon.night[index]) { stop.setAttribute("stop-color", snapshot.moon.night[index]); stop.style.stopColor = snapshot.moon.night[index]; }
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", snapshot.vars["--theme-bg"]);
  }
  function setLogoSteady(theme) {
    document.querySelectorAll(".brand-mark .theme-logo").forEach(img => {
      const active = img.classList.contains(`theme-logo--${theme}`);
      img.style.opacity = active ? "1" : "0";
      img.style.zIndex = active ? "1" : "0";
    });
  }
  let activeThemeName = null;
  let liveThemeSnapshot = null;
  let themeAnimFrame = null;
  let logoFadeFromTheme = null;

  function applyTheme(theme, notify = false, immediate = false) {
    const normalizedTheme = theme === "lavender" ? "night" : theme;
    const chosen = THEMES.includes(normalizedTheme) ? normalizedTheme : "sand";
    const prevTheme = activeThemeName;
    activeThemeName = chosen;
    document.body.dataset.theme = chosen;
    document.querySelectorAll("button[data-theme]").forEach(button => {
      const active = button.dataset.theme === chosen;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem(THEME_KEY, chosen); } catch {}

    const targetPalette = THEME_PALETTES[chosen] || THEME_PALETTES.sand;
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (immediate || !liveThemeSnapshot || reducedMotion || prevTheme === chosen) {
      if (themeAnimFrame !== null) { cancelAnimationFrame(themeAnimFrame); themeAnimFrame = null; }
      logoFadeFromTheme = null;
      document.body.classList.remove("theme-transitioning");
      liveThemeSnapshot = cloneThemePalette(targetPalette);
      writeThemeSnapshot(liveThemeSnapshot);
      setLogoSteady(chosen);
      if (notify) showToast(translateText("테마를 변경했어요."));
      return;
    }

    if (themeAnimFrame !== null) { cancelAnimationFrame(themeAnimFrame); themeAnimFrame = null; }
    const startSnapshot = cloneThemePalette(liveThemeSnapshot);
    const outgoingTheme = prevTheme && prevTheme !== chosen ? prevTheme : logoFadeFromTheme;
    logoFadeFromTheme = outgoingTheme;
    document.body.classList.add("theme-transitioning");
    document.querySelectorAll(".brand-mark .theme-logo").forEach(img => {
      if (img.classList.contains(`theme-logo--${chosen}`)) {
        img.style.zIndex = "2";
        img.style.opacity = "0";
      } else if (outgoingTheme && img.classList.contains(`theme-logo--${outgoingTheme}`)) {
        img.style.zIndex = "1";
        img.style.opacity = "1";
      } else {
        img.style.zIndex = "0";
        img.style.opacity = "0";
      }
    });

    const duration = 420;
    const startTime = performance.now();
    const step = (now) => {
      const rawT = Math.min(1, (now - startTime) / duration);
      const easedT = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
      liveThemeSnapshot = interpolateThemePalette(startSnapshot, targetPalette, easedT);
      writeThemeSnapshot(liveThemeSnapshot);
      const incomingLogo = document.querySelector(`.brand-mark .theme-logo--${chosen}`);
      if (incomingLogo) incomingLogo.style.opacity = String(easedT);
      if (rawT < 1) {
        themeAnimFrame = requestAnimationFrame(step);
      } else {
        themeAnimFrame = null;
        logoFadeFromTheme = null;
        liveThemeSnapshot = cloneThemePalette(targetPalette);
        writeThemeSnapshot(liveThemeSnapshot);
        setLogoSteady(chosen);
        document.body.classList.remove("theme-transitioning");
      }
    };
    themeAnimFrame = requestAnimationFrame(step);
    if (notify) showToast(translateText("테마를 변경했어요."));
  }
  function chooseSound(sound) {
    if (!Object.prototype.hasOwnProperty.call(soundNames, sound)) return;
    selectedSound = sound;
    saveSoundPrefs();
    updateSoundUi();
    if (soundOn || soundLoading) startSound(); else showToast(formatSoundSelectedToast(sound));
  }
  function addSubject(name) {
    const clean = name.trim();
    if (!clean) { showToast(translateText("과목 이름을 입력해 주세요.")); return; }
    if (state.subjects.some(subject => subject.name.toLocaleLowerCase() === clean.toLocaleLowerCase())) { showToast(translateText("이미 있는 과목이에요.")); return; }
    const subject = { id: `subject-${Date.now()}-${Math.random().toString(36).slice(2,7)}`, name: clean };
    state.subjects.push(subject); selectedSubjectId = subject.id; saveState(); renderSubjectSelect(); updateStats();
    $("subjectNameInput").value = ""; $("subjectForm").hidden = true; $("addSubjectBtn").setAttribute("aria-expanded", "false"); showToast(formatAddedSubjectToast(clean));
    const activeChip = $("subjectChoices")?.querySelector(".subject-choice.active");
    activeChip?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
  }

  const idleBreathingTips = [
    "집중 전 잠깐의 심호흡은 집중력을 최대 60%까지\n향상시킨다는 연구결과가 있어요.",
    "'집중 시작' 버튼을 꾹 누르면 잠깐의 심호흡이 가능해요.",
    "심호흡하는 도중에 스킵할 수 있어요."
  ];
  let idleTipIndex = 0;
  function stopIdleCaptionRotation() {
    if (homeCaptionInterval !== null) { clearInterval(homeCaptionInterval); homeCaptionInterval = null; }
    if (homeCaptionFadeTimeout !== null) { clearTimeout(homeCaptionFadeTimeout); homeCaptionFadeTimeout = null; }
    const caption = $("moonCaption");
    if (caption) caption.classList.remove("is-fading");
  }
  function startIdleCaptionRotation() {
    stopIdleCaptionRotation();
    idleTipIndex = 0;
    const caption = $("moonCaption");
    if (caption) {
      caption.classList.remove("is-fading");
      caption.textContent = translateText(idleBreathingTips[idleTipIndex]);
    }
    homeCaptionInterval = setInterval(() => {
      if (mode !== "timer" || breathingStartedAt !== null || breathingPaused || sessionActive || timerInterval !== null) return;
      idleTipIndex = (idleTipIndex + 1) % idleBreathingTips.length;
      if (homeCaptionFadeTimeout !== null) clearTimeout(homeCaptionFadeTimeout);
      caption.classList.add("is-fading");
      homeCaptionFadeTimeout = setTimeout(() => {
        homeCaptionFadeTimeout = null;
        if (mode !== "timer" || breathingStartedAt !== null || breathingPaused || sessionActive || timerInterval !== null) return;
        caption.textContent = translateText(idleBreathingTips[idleTipIndex]);
        requestAnimationFrame(() => caption.classList.remove("is-fading"));
      }, 250);
    }, 4000);
  }
  // Keep the idle home copy visible from the first tip; timer starts once intro is swiped away.
  $("moonCaption").textContent = translateText(idleBreathingTips[idleTipIndex]);

  const startButton = $("startBtn");
  let holdTimer = null;
  let holdTriggered = false;
  let suppressHoldClick = false;
  let suppressHoldTimer = null;
  function armClickSuppression() {
    suppressHoldClick = true;
    if (suppressHoldTimer !== null) clearTimeout(suppressHoldTimer);
    suppressHoldTimer = setTimeout(() => {
      suppressHoldClick = false;
      suppressHoldTimer = null;
    }, 350);
  }
  startButton.addEventListener("pointerdown", (event) => {
    suppressHoldClick = false;
    if (suppressHoldTimer !== null) { clearTimeout(suppressHoldTimer); suppressHoldTimer = null; }
    if (mode !== "timer" || timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    holdTriggered = false;
    holdTimer = setTimeout(() => {
      holdTimer = null;
      holdTriggered = true;
      armClickSuppression();
      startBreathingMode();
    }, 1500);
  });
  function finishStartPress() {
    if (holdTriggered) {
      holdTriggered = false;
      armClickSuppression();
      return;
    }
    if (holdTimer !== null) {
      clearTimeout(holdTimer);
      holdTimer = null;
      armClickSuppression();
      startTimer();
    }
  }
  startButton.addEventListener("pointerup", finishStartPress);
  startButton.addEventListener("pointercancel", () => {
    if (holdTimer !== null) clearTimeout(holdTimer);
    holdTimer = null;
    if (holdTriggered) { holdTriggered = false; armClickSuppression(); }
  });
  startButton.addEventListener("lostpointercapture", () => {
    if (holdTimer !== null) clearTimeout(holdTimer);
    holdTimer = null;
    if (holdTriggered) { holdTriggered = false; armClickSuppression(); }
  });
  startButton.addEventListener("contextmenu", (event) => event.preventDefault());
  startButton.addEventListener("click", (event) => {
    if (suppressHoldClick) {
      suppressHoldClick = false;
      if (suppressHoldTimer !== null) { clearTimeout(suppressHoldTimer); suppressHoldTimer = null; }
      event.preventDefault();
      return;
    }
    startTimer();
  });
  $("resetBtn").addEventListener("click", resetTimer);
  $("skipBtn").addEventListener("click", () => {
    if (breathingStartedAt !== null || breathingPaused) {
      if (!breathingPaused) {
        breathingElapsedMs += Date.now() - breathingStartedAt;
        breathingPaused = true;
        breathingStartedAt = null;
        if (breathingInterval !== null) clearInterval(breathingInterval);
        breathingInterval = null;
        stopBreathingAnimation();
        renderBreathingMoonAt(breathingElapsedMs);
        $("breathMessage").textContent = translateText("심호흡이 일시정지됐어요. 네모 버튼을 다시 누르면 이어서 진행해요.");
        updateStatus("심호흡을 일시정지했어요");
      } else {
        breathingPaused = false;
        breathingStartedAt = Date.now();
        breathingInterval = setInterval(updateBreathing, 100);
        startBreathingAnimation();
        updateBreathing();
        updateStatus("심호흡을 이어서 진행해요");
      }
      return;
    }
    finishSession();
  });
  $("timerModeBtn").addEventListener("click", () => setMode("timer"));
  $("stopwatchModeBtn").addEventListener("click", () => setMode("stopwatch"));
  function formatDurationLabel(minutes) {
    const hours = Math.floor(minutes / 60), mins = minutes % 60;
    const hUnit = currentLanguage === "en" ? " h" : translateText("시간");
    const mUnit = currentLanguage === "en" ? " min" : translateText("분");
    return hours ? `${hours}${hUnit}${mins ? ` ${mins}${mUnit}` : ""}` : `${mins}${mUnit}`;
  }
  function updateDurationTotal() {
    const el = $("durationTotal");
    if (el) el.textContent = `${translateText("선택한 시간")} · ${formatDurationLabel(selectedMinutes)}`;
  }
  function selectDuration(minutes, label, isCustomName = false) {
    if (timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) { showToast(translateText("시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.")); return; }
    selectedMinutes = Number(minutes);
    selectedPresetCustomName = isCustomName ? String(label || "") : "";
    selectedPresetLabel = label || (selectedMinutes > 0 ? `${selectedMinutes}분` : "0분");
    remainingSeconds = selectedMinutes * 60;
    updateDurationTotal(); updateTimerDisplay(); updateStatus(() => formatPresetSessionStatus());
    document.querySelectorAll("#durationRow [data-preset-minutes]").forEach(button => button.classList.toggle("active", button.dataset.presetMinutes === String(selectedMinutes) && button.dataset.presetName === selectedPresetLabel));
  }
  function renderDurationPresets() {
    const row = $("durationRow");
    if (!row) return;
    customPresets = normalizeDurationPresets(customPresets);
    row.replaceChildren();
    customPresets.forEach((preset, index) => {
      const item = document.createElement("div");
      item.className = "duration-preset-item";
      const button = document.createElement("button");
      button.type = "button"; button.className = "duration-btn";
      button.dataset.presetMinutes = String(preset.minutes); button.dataset.presetName = preset.name;
      const isUnnamedPreset = preset.name === `${preset.minutes}분`;
      const durationLabel = formatDurationLabel(Number(preset.minutes));
      button.textContent = isUnnamedPreset ? durationLabel : `${preset.name} · ${durationLabel}`;
      if (selectedMinutes === Number(preset.minutes) && selectedPresetLabel === preset.name) button.classList.add("active");
      let holdTimer = null;
      let holdTriggered = false;
      let pressX = 0;
      let pressY = 0;
      const cancelHold = () => {
        if (holdTimer !== null) { clearTimeout(holdTimer); holdTimer = null; }
      };
      const deletePreset = () => {
        const removed = customPresets[index];
        if (!removed) return;
        const displayName = removed.name === `${removed.minutes}분` ? formatDurationLabel(Number(removed.minutes)) : removed.name;
        if (!window.confirm(formatDeletePresetConfirm(displayName))) return;
        customPresets.splice(index, 1);
        saveDurationPresets();
        const sessionRunning = timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused;
        if (!sessionRunning && selectedPresetLabel === removed.name && selectedMinutes === Number(removed.minutes)) {
          selectedMinutes = 0; selectedPresetLabel = "0분"; selectedPresetCustomName = ""; remainingSeconds = 0;
          updateDurationTotal(); updateTimerDisplay(); updateStatus("집중할 준비가 됐어요");
        }
        renderDurationPresets();
        showToast(translateText("시간 버튼을 삭제했어요."));
      };
      button.addEventListener("pointerdown", event => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        holdTriggered = false;
        pressX = event.clientX;
        pressY = event.clientY;
        cancelHold();
        holdTimer = setTimeout(() => {
          holdTimer = null;
          holdTriggered = true;
          deletePreset();
        }, 1500);
      });
      button.addEventListener("pointermove", event => {
        if (holdTimer === null) return;
        if (Math.hypot(event.clientX - pressX, event.clientY - pressY) > 10) cancelHold();
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach(type => button.addEventListener(type, cancelHold));
      button.addEventListener("contextmenu", event => event.preventDefault());
      button.addEventListener("click", event => {
        if (holdTriggered) { event.preventDefault(); event.stopPropagation(); holdTriggered = false; return; }
        selectDuration(Number(preset.minutes), preset.name, !isUnnamedPreset);
      });
      item.append(button);
      row.appendChild(item);
    });
    if (typeof window.stillUpdateFocusFit === "function") requestAnimationFrame(window.stillUpdateFocusFit);
  }
  $("addDurationPresetBtn").addEventListener("click", () => {
    $("customDurationForm").hidden = !$("customDurationForm").hidden;
    if (!$("customDurationForm").hidden) $("presetNameInput")?.focus();
  });
  $("customDurationForm").addEventListener("submit", event => {
    event.preventDefault();
    const enteredName = $("presetNameInput").value.trim();
    const minutes = Number($("presetMinutesInput").value);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) { showToast(translateText("1~600분 사이의 시간을 입력해 주세요.")); return; }
    const name = enteredName || `${minutes}분`;
    const existing = customPresets.findIndex(p => p.name === name);
    const preset = { name, minutes };
    if (existing >= 0) customPresets[existing] = preset; else customPresets.push(preset);
    saveDurationPresets();
    renderDurationPresets(); selectDuration(minutes, name, Boolean(enteredName));
    const newlyAddedBtn = $("durationRow")?.querySelector(`.duration-btn[data-preset-name="${CSS.escape(name)}"]`);
    newlyAddedBtn?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    $("presetNameInput").value = ""; $("presetMinutesInput").value = ""; $("customDurationForm").hidden = true;
  });
  renderDurationPresets();
  $("clearDurationBtn")?.addEventListener("click", () => {
    if (timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) { showToast(translateText("시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.")); return; }
    selectedMinutes = 0; selectedPresetLabel = "0분"; selectedPresetCustomName = ""; remainingSeconds = 0;
    document.querySelectorAll("#durationRow [data-preset-minutes]").forEach(button => button.classList.remove("active"));
    updateDurationTotal(); updateTimerDisplay(); updateStatus("집중할 준비가 됐어요");
  });
  updateDurationTotal();
  document.querySelectorAll(".sound-card").forEach(card => card.addEventListener("click", () => chooseSound(card.dataset.sound)));
  $("soundToggleBtn").addEventListener("click", () => soundOn ? stopSound() : startSound());
  document.querySelectorAll("button[data-theme]").forEach(button => button.addEventListener("click", () => applyTheme(button.dataset.theme, true)));
  $("volumeSlider").addEventListener("input", () => {
    const volume = Math.min(100, Math.max(0, Math.round(Number($("volumeSlider").value))));
    soundPrefs.volume = volume;
    if (volume > 0) lastNonZeroVolume = volume;
    saveSoundPrefs();
    updateSoundUi();
    applyLiveVolume(0.08);
  });
  $("muteToggleBtn")?.addEventListener("click", () => {
    if (soundPrefs.volume > 0) {
      lastNonZeroVolume = soundPrefs.volume;
      soundPrefs.volume = 0;
    } else {
      soundPrefs.volume = lastNonZeroVolume || 35;
    }
    saveSoundPrefs();
    updateSoundUi();
    applyLiveVolume(0.06);
  });
  $("autoPlaySoundToggle")?.addEventListener("click", () => {
    soundPrefs.autoPlayWithTimer = !soundPrefs.autoPlayWithTimer;
    saveSoundPrefs();
    updateSoundUi();
  });
  $("addSubjectBtn").addEventListener("click", () => {
    const form = $("subjectForm");
    form.hidden = !form.hidden;
    $("addSubjectBtn").setAttribute("aria-expanded", String(!form.hidden));
    if (!form.hidden) $("subjectNameInput").focus();
  });
  $("subjectForm").addEventListener("submit", event => { event.preventDefault(); addSubject($("subjectNameInput").value); });
  $("subjectSelect").addEventListener("change", event => { selectedSubjectId = event.target.value; renderSubjectSelect(); });
  $("premiumBtn").addEventListener("click", () => {
    const dialog = $("premiumDialog");
    dialog.showModal();
    $("closePremiumBtn")?.blur();
    dialog.focus({ preventScroll: true });
  });
  $("closePremiumBtn").addEventListener("click", () => $("premiumDialog").close());
  $("premiumOkayBtn").addEventListener("click", () => $("premiumDialog").close());
  $("clearDataBtn").addEventListener("click", () => {
    if (confirm(translateText("이 기기에 저장된 집중 기록과 과목을 모두 초기화할까요?"))) {
      state = defaultState(); selectedSubjectId = state.subjects[0].id; sessionActive = false; sessionSubjectId = null;
      stopClockOnly(); $("subjectSelect").disabled = false; stopSound(); remainingSeconds = selectedMinutes * 60; stopwatchBaseSeconds = 0;
      try { localStorage.removeItem("still-focus-footprint-v1"); } catch {}
      saveState(); renderSubjectSelect(); updateStats(); updateTimerDisplay();
      window.dispatchEvent(new CustomEvent("still:records-reset"));
      showToast(translateText("기록과 과목을 초기화했어요."));
    }
  });
  const resumeSoundIfActive = () => {
    if (soundOn && audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().then(() => scheduleRainSections()).catch(() => {});
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && timerInterval !== null) tick();
    if (!document.hidden) resumeSoundIfActive();
  });
  window.addEventListener("pageshow", resumeSoundIfActive);
  window.addEventListener("pagehide", () => { if (audioCtx && audioCtx.state === "running") audioCtx.suspend().catch(() => {}); });
  function updateFocusFit() {
    const subjectForm = $("subjectForm");
    const durationForm = $("customDurationForm");
    if (document.body.dataset.activeScreen !== "focus") return;
    if ((subjectForm && !subjectForm.hidden) || (durationForm && !durationForm.hidden)) return;
    document.body.classList.remove("focus-compact");
    if (document.documentElement.scrollHeight > window.innerHeight + 2) {
      document.body.classList.add("focus-compact");
    }
    if (typeof window.stillSyncIntroMoon === "function") window.stillSyncIntroMoon();
  }
  window.stillUpdateFocusFit = updateFocusFit;
  window.addEventListener("resize", updateFocusFit);
  window.addEventListener("orientationchange", () => setTimeout(updateFocusFit, 60));

  function buildTypedGreeting() {
    const line1El = $("introGreetingLine1");
    const line2El = $("introGreetingLine2");
    if (!line1El || !line2El) return [];
    const copyByLang = {
      ko: { sub: "지금 이 순간에 집중하세요.", main: "오늘의 집중 시간을", accent: "만들어 볼까요?" },
      en: { sub: "Focus on this moment.", main: "Your focus time for today,", accent: "shall we make it?" },
      ja: { sub: "今この瞬間に集中しましょう。", main: "今日の集中時間を", accent: "始めてみましょうか？" },
      zh: { sub: "专注于此刻。", main: "今天的专注时长，", accent: "开始吧？" }
    };
    const copy = copyByLang[currentLanguage] || copyByLang.ko;
    const chars = [];
    const appendChars = (container, text, isAccent) => {
      const tokens = text.split(/(\s+)/);
      tokens.forEach(token => {
        if (!token) return;
        if (/^\s+$/.test(token)) {
          const space = document.createElement("span");
          space.className = "intro-char is-space";
          space.textContent = "\u00A0";
          container.appendChild(space);
          chars.push(space);
          return;
        }
        const word = document.createElement("span");
        word.className = "intro-word";
        for (const ch of token) {
          const span = document.createElement("span");
          span.className = "intro-char" + (isAccent ? " is-accent" : "");
          span.textContent = ch;
          word.appendChild(span);
          chars.push(span);
        }
        container.appendChild(word);
      });
    };
    line1El.replaceChildren();
    line2El.replaceChildren();
    appendChars(line1El, copy.sub, false);
    appendChars(line2El, copy.main, false);
    line2El.appendChild(document.createElement("br"));
    appendChars(line2El, copy.accent, true);
    return chars;
  }

  function initIntroScreen() {
    const intro = $("introScreen");
    if (!intro) { startIdleCaptionRotation(); return; }
    const creditEl = $("introMakerCredit");
    if (creditEl) creditEl.textContent = APP_MAKER_CREDIT;
    const typedChars = buildTypedGreeting();

    const syncIntroMoonPosition = () => {
      if (intro.hidden) return;
      const targetOrbit = document.querySelector("#moonStage .moon-orbit");
      const introOrbit = intro.querySelector(".intro-moon-orbit");
      if (!targetOrbit || !introOrbit) return;
      const rect = targetOrbit.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const screenRect = intro.getBoundingClientRect();
      const targetCenterX = rect.left + rect.width / 2;
      const nextTop = rect.top - screenRect.top;
      const nextCenterX = targetCenterX - screenRect.left;
      intro.style.setProperty("--intro-moon-size", `${rect.width}px`);
      intro.style.setProperty("--intro-moon-top", `${nextTop}px`);
      intro.style.setProperty("--intro-moon-center-x", `${nextCenterX}px`);

      const actual = introOrbit.getBoundingClientRect();
      const actualCenterX = actual.left + actual.width / 2;
      const dy = rect.top - actual.top;
      const dx = targetCenterX - actualCenterX;
      if (Math.abs(dy) > 0.2) intro.style.setProperty("--intro-moon-top", `${nextTop + dy}px`);
      if (Math.abs(dx) > 0.2) intro.style.setProperty("--intro-moon-center-x", `${nextCenterX + dx}px`);
    };
    window.stillSyncIntroMoon = syncIntroMoonPosition;
    syncIntroMoonPosition();
    requestAnimationFrame(syncIntroMoonPosition);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncIntroMoonPosition).catch(() => {});
    }
    let moonResizeObserver = null;
    const targetOrbitEl = document.querySelector("#moonStage .moon-orbit");
    if (typeof ResizeObserver === "function" && targetOrbitEl) {
      moonResizeObserver = new ResizeObserver(syncIntroMoonPosition);
      moonResizeObserver.observe(targetOrbitEl);
      moonResizeObserver.observe(document.body);
    }
    window.addEventListener("load", syncIntroMoonPosition);
    window.addEventListener("resize", syncIntroMoonPosition);
    window.addEventListener("scroll", syncIntroMoonPosition, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", syncIntroMoonPosition);
      window.visualViewport.addEventListener("scroll", syncIntroMoonPosition);
    }

    const updateIntroMoon = (progress) => renderMoonPhaseVisual({
      progress,
      litPathId: "introMoonLitPath",
      clipPathId: "introMoonLitClip",
      surfaceClipId: "introMoonSurfaceClip",
      ringId: "introRingProgress"
    });
    let dismissed = false;

    function dismissIntro() {
      if (dismissed || intro.hidden) return;
      if (typeof window.stillUpdateFocusFit === "function") window.stillUpdateFocusFit();
      syncIntroMoonPosition();
      dismissed = true;
      window.removeEventListener("load", syncIntroMoonPosition);
      window.removeEventListener("resize", syncIntroMoonPosition);
      window.removeEventListener("scroll", syncIntroMoonPosition);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener("resize", syncIntroMoonPosition);
        window.visualViewport.removeEventListener("scroll", syncIntroMoonPosition);
      }
      if (moonResizeObserver) { moonResizeObserver.disconnect(); moonResizeObserver = null; }
      intro.classList.add("is-dismissing");
      const finish = () => {
        intro.hidden = true;
        intro.setAttribute("aria-hidden", "true");
        window.stillSyncIntroMoon = null;
        updateFocusFit();
        startIdleCaptionRotation();
      };
      const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) finish();
      else setTimeout(finish, 560);
    }

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      updateIntroMoon(1);
      typedChars.forEach(ch => ch.classList.add("is-visible"));
      setTimeout(dismissIntro, 700);
    } else {
      updateIntroMoon(0);
      const animStart = performance.now();
      const animDuration = 3500;
      const typeDelay = 120;
      const typeDuration = 2960;
      let revealed = 0;
      const animateIntroMoon = (now) => {
        if (intro.hidden || dismissed) return;
        const elapsed = now - animStart;
        const t = Math.min(1, elapsed / animDuration);
        // Quartic ease-in-out: starts gently, accelerates strongly through the middle, and settles softly.
        const eased = t < 0.5 ? 8 * Math.pow(t, 4) : 1 - Math.pow(-2 * t + 2, 4) / 2;
        updateIntroMoon(eased);
        const typeProgress = Math.min(1, Math.max(0, (elapsed - typeDelay) / typeDuration));
        const targetCount = t >= 1 ? typedChars.length : Math.floor(typeProgress * typedChars.length);
        while (revealed < targetCount) {
          typedChars[revealed].classList.add("is-visible");
          revealed += 1;
        }
        if (t < 1) {
          syncIntroMoonPosition();
          requestAnimationFrame(animateIntroMoon);
        } else {
          syncIntroMoonPosition();
          setTimeout(dismissIntro, 200);
        }
      };
      requestAnimationFrame(animateIntroMoon);
    }
  }

  const savedLanguage = (()=>{try{return localStorage.getItem(LANGUAGE_KEY)||"ko"}catch{return "ko"}})();
  document.querySelectorAll(".language-option").forEach(button=>button.addEventListener("click",()=>applyLanguage(button.dataset.language)));
  applyLanguage(savedLanguage, false);
  initIntroScreen();
  renderSubjectSelect(); applyTheme(savedTheme || "sand", false, true); updateStats(); updateTimerDisplay(); updateStatus("집중할 준비가 됐어요"); updateSoundUi();
  requestAnimationFrame(updateFocusFit);
})();


// v51 bottom floating navigation + horizontal swipe between screens
(() => {
  const nav = document.querySelector('.floating-nav');
  if (!nav) return;
  const buttons = [...nav.querySelectorAll('[data-target]')];
  const screens = [...document.querySelectorAll('.app-screen[data-screen]')];
  const screenOrder = buttons.map(b => b.dataset.target);
  let currentTarget = 'focus';

  function showScreen(target, direction = 0) {
    if (!screenOrder.includes(target)) return;
    const prevIndex = screenOrder.indexOf(currentTarget);
    const nextIndex = screenOrder.indexOf(target);
    const effectiveDir = direction || (nextIndex > prevIndex ? 1 : nextIndex < prevIndex ? -1 : 0);
    currentTarget = target;
    document.body.dataset.activeScreen = target;
    screens.forEach(screen => {
      const active = screen.dataset.screen === target;
      screen.classList.remove('is-slide-next', 'is-slide-prev');
      screen.classList.toggle('active', active);
      if (active && effectiveDir > 0) screen.classList.add('is-slide-next');
      else if (active && effectiveDir < 0) screen.classList.add('is-slide-prev');
      screen.setAttribute('aria-hidden', String(!active));
    });
    buttons.forEach(button => {
      const active = button.dataset.target === target;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0, behavior: direction ? 'smooth' : 'auto' });
    window.dispatchEvent(new CustomEvent('still:screen-change', { detail: { target } }));
    if (target === 'focus' && typeof window.stillUpdateFocusFit === 'function') {
      requestAnimationFrame(window.stillUpdateFocusFit);
    }
  }
  buttons.forEach(button => button.addEventListener('click', () => showScreen(button.dataset.target)));

  let swipeStartX = 0;
  let swipeStartY = 0;
  let swipeTracking = false;
  let swipeCancelled = false;

  function canStartSwipe(targetEl) {
    const intro = document.getElementById('introScreen');
    if (intro && !intro.hidden) return false;
    const dialog = document.getElementById('premiumDialog');
    if (dialog && dialog.open) return false;
    if (!targetEl) return true;
    const scrollStrip = targetEl.closest('.subject-choices, .duration-row');
    if (scrollStrip && scrollStrip.scrollWidth > scrollStrip.clientWidth + 1) return false;
    if (targetEl.closest('input, textarea, select, option, .start-btn, .duration-preset-item, .floating-nav')) return false;
    return true;
  }

  document.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1) { swipeTracking = false; return; }
    if (!canStartSwipe(event.target)) { swipeTracking = false; return; }
    swipeStartX = event.touches[0].clientX;
    swipeStartY = event.touches[0].clientY;
    swipeTracking = true;
    swipeCancelled = false;
  }, { passive: true });

  document.addEventListener('touchmove', (event) => {
    if (!swipeTracking || swipeCancelled || event.touches.length !== 1) return;
    const dx = event.touches[0].clientX - swipeStartX;
    const dy = event.touches[0].clientY - swipeStartY;
    if (Math.abs(dy) > 22 && Math.abs(dy) > Math.abs(dx)) {
      swipeCancelled = true;
    }
  }, { passive: true });

  document.addEventListener('touchend', (event) => {
    if (!swipeTracking || swipeCancelled || event.changedTouches.length !== 1) {
      swipeTracking = false;
      return;
    }
    swipeTracking = false;
    const dx = event.changedTouches[0].clientX - swipeStartX;
    const dy = event.changedTouches[0].clientY - swipeStartY;
    if (Math.abs(dx) < 54 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const idx = screenOrder.indexOf(currentTarget);
    if (dx < 0 && idx < screenOrder.length - 1) showScreen(screenOrder[idx + 1], 1);
    else if (dx > 0 && idx > 0) showScreen(screenOrder[idx - 1], -1);
  }, { passive: true });

  document.addEventListener('touchcancel', () => { swipeTracking = false; }, { passive: true });

  showScreen('focus');
})();
