(() => {
  const $ = (id) => document.getElementById(id);
  const APP_MAKER_CREDIT = "made by still.";
  const LANGUAGE_KEY = "still-language-v1";
  const translations = {
    "지금 이 순간에 집중하세요.":"Focus on this moment", "오늘의 집중 시간을":"Your focus time for today", "만들어 볼까요?":"Shall we make it?", "지금 공부할 과목":"Studying now", "과목 추가":"Add subject", "과목 만들기":"Add subject", "집중할 준비가 됐어요":"Ready to focus", "타이머":"Timer", "스톱워치":"Stopwatch", "집중 시작":"Start focusing", "집중 시간 선택":"Choose focus time", "시간 버튼 이름":"Preset name", "시간(분)":"Time (minutes)", "버튼 만들기":"Create preset", "집중 사운드":"Focus sounds", "자연 녹음 · 기기 생성":"Field recording · Device audio", "소리는 기기에서 생성돼요":"Sounds are generated on your device", "빗소리":"Rain", "차분한 빗방울":"Gentle raindrops", "비행기":"Airplane", "일정한 저음":"Steady low hum", "도서관":"Library", "부드러운 룸 노이즈":"Soft room noise", "화이트 노이즈":"White noise", "사운드 재생":"Play sound", "볼륨":"Volume", "오늘의 기록":"Today's records", "과목별 누적":"Subject totals", "오늘 기록":"Today", "오늘 집중":"Focused today", "완료 세션":"Completed sessions", "연속 기록":"Day streak", "아직 기록이 없어요. 첫 집중을 시작해 보세요.":"No records yet. Start your first focus session.", "분위기 테마":"Appearance theme", "편안한 색으로 집중해요":"Choose a calming color", "세이지":"Sage", "나이트":"Night", "오션":"Ocean", "샌드":"Sand", "집중":"Focus", "사운드":"Sounds", "기록":"Records", "설정":"Settings", "기록 초기화":"Reset records", "언어 / Language":"Language", "앱 표시 언어":"App language", "기록 관리":"Record management", "저장된 공부 기록 관리":"Manage saved study records", "과목 설정":"Subject settings", "기록할 과목":"Subject to track", "새 과목 이름":"New subject name", "타이머 및 스톱워치":"Timer and stopwatch", "시간 측정 방식":"Time mode", "달이 차오를수록 집중도 쌓여요":"As the moon fills, your focus grows", "타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요.":"When the timer ends, your focus time is saved to the selected subject.", "집중은 작은 선택에서 시작돼요.":"Focus starts with a small choice.", "새로운 집중을 시작해요":"Start a new focus session", "초승달처럼 집중이 차오르고 있어요":"Focus is growing like a crescent moon", "반달을 지나고 있어요":"You are halfway there", "보름달을 향해 가고 있어요":"Moving toward a full moon", "보름달처럼 꽉 채웠어요":"Fully focused, like a full moon", "집중 세션":"FOCUS SESSION", "기타":"Other", "25분":"25 min", "50분":"50 min", "90분":"90 min", "25분 집중 세션":"25 min focus session", "50분 집중 세션":"50 min focus session", "90분 집중 세션":"90 min focus session" 
  };
  Object.assign(translations, {"선택한 시간":"Selected time", "시간":"h", "분":"min", "1시간":"1 hour", "시간 초기화":"Reset time"});
  const englishToKorean = Object.fromEntries(Object.entries(translations).map(([ko,en])=>[en,ko]));
  const extraTranslations = {
    ja: {"지금 이 순간에 집중하세요.":"今この瞬間に集中しましょう。","오늘의 집중 시간을":"今日の集中時間を","만들어 볼까요?":"始めてみましょうか？","지금 공부할 과목":"今勉強する科目","과목 추가":"科目を追加","과목 만들기":"科目を追加","집중할 준비가 됐어요":"集中する準備ができました","타이머":"タイマー","스톱워치":"ストップウォッチ","집중 시작":"集中を始める","집중 시간 선택":"集中時間を選択","시간 버튼 이름":"プリセット名","시간(분)":"時間（分）","버튼 만들기":"作成","집중 사운드":"集中サウンド","자연 녹음 · 기기 생성":"自然録音・端末生成","소리는 기기에서 생성돼요":"サウンドは端末上で生成されます","빗소리":"雨音","차분한 빗방울":"穏やかな雨音","비행기":"飛行機","일정한 저음":"一定の低い音","도서관":"図書館","부드러운 룸 노이즈":"穏やかな環境音","화이트 노이즈":"ホワイトノイズ","사운드 재생":"サウンドを再生","볼륨":"音量","오늘의 기록":"今日の記録","과목별 누적":"科目別の合計","오늘 기록":"今日の記録","오늘 집중":"今日の集中時間","완료 세션":"完了したセッション","연속 기록":"連続記録","아직 기록이 없어요. 첫 집중을 시작해 보세요.":"記録はまだありません。最初の集中セッションを始めましょう。","분위기 테마":"カラーテーマ","편안한 색으로 집중해요":"落ち着く色を選びましょう","세이지":"セージ","나이트":"ナイト","오션":"オーシャン","샌드":"サンド","집중":"集中","사운드":"サウンド","기록":"記録","설정":"設定","기록 초기화":"記録をリセット","언어":"言語","앱 표시 언어":"アプリの表示言語","기록 관리":"記録管理","저장된 공부 기록 관리":"保存した学習記録を管理","과목 설정":"科目設定","기록할 과목":"記録する科目","새 과목 이름":"新しい科目名","타이머 및 스톱워치":"タイマーとストップウォッチ","시간 측정 방식":"時間の計測方法","달이 차오를수록 집중도 쌓여요":"月が満ちるように集中も積み重なります","타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요.":"タイマーが終了すると、選択した科目に集中時間が記録されます。","집중은 작은 선택에서 시작돼요.":"集中は小さな選択から始まります。", "새로운 집중을 시작해요":"新しい集中を始めましょう", "초승달처럼 집중이 차오르고 있어요":"三日月のように集中が満ちていきます", "반달을 지나고 있어요":"半月を過ぎました", "보름달을 향해 가고 있어요":"満月に向かって集中しています", "보름달처럼 꽉 채웠어요":"満月のように集中できました", "집중 세션":"集中セッション", "기타":"その他", "25분":"25分", "50분":"50分", "90분":"90分", "25분 집중 세션":"25分の集中セッション", "50분 집중 세션":"50分の集中セッション", "90분 집중 세션":"90分の集中セッション"},
    zh: {"지금 이 순간에 집중하세요.":"专注于此刻。","오늘의 집중 시간을":"今天的专注时长","만들어 볼까요?":"开始吧？","지금 공부할 과목":"现在学习的科目","과목 추가":"添加科目","과목 만들기":"添加科目","집중할 준비가 됐어요":"已准备好专注","타이머":"计时器","스톱워치":"秒表","집중 시작":"开始专注","집중 시간 선택":"选择专注时长","시간 버튼 이름":"预设名称","시간(분)":"时间（分钟）","버튼 만들기":"创建","집중 사운드":"专注音效","자연 녹음 · 기기 생성":"实景录音 · 设备生成","소리는 기기에서 생성돼요":"声音由设备生成","빗소리":"雨声","차분한 빗방울":"轻柔雨滴声","비행기":"飞机","일정한 저음":"平稳低频声","도서관":"图书馆","부드러운 룸 노이즈":"柔和环境音","화이트 노이즈":"白噪音","사운드 재생":"播放声音","볼륨":"音量","오늘의 기록":"今日记录","과목별 누적":"各科目累计","오늘 기록":"今日记录","오늘 집중":"今日专注","완료 세션":"完成次数","연속 기록":"连续记录","아직 기록이 없어요. 첫 집중을 시작해 보세요.":"还没有记录。开始你的第一次专注吧。","분위기 테마":"主题颜色","편안한 색으로 집중해요":"选择舒适的颜色","세이지":"鼠尾草绿","나이트":"夜色","오션":"海洋蓝","샌드":"沙色","집중":"专注","사운드":"音效","기록":"记录","설정":"设置","기록 초기화":"清除记录","언어":"语言","앱 표시 언어":"应用显示语言","기록 관리":"记录管理","저장된 공부 기록 관리":"管理已保存的学习记录","과목 설정":"科目设置","기록할 과목":"要记录的科目","새 과목 이름":"新科目名称","타이머 및 스톱워치":"计时器和秒表","시간 측정 방식":"计时方式","달이 차오를수록 집중도 쌓여요":"专注如月光般逐渐累积","타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요.":"计时结束后，专注时长将记录到所选科目。","집중은 작은 선택에서 시작돼요.":"专注始于一个小小的选择。", "새로운 집중을 시작해요":"开始新的专注", "초승달처럼 집중이 차오르고 있어요":"专注如新月般逐渐增长", "반달을 지나고 있어요":"专注已过半", "보름달을 향해 가고 있어요":"正朝满月迈进", "보름달처럼 꽉 채웠어요":"像满月一样充满专注", "집중 세션":"专注时段", "기타":"其他", "25분":"25分钟", "50분":"50分钟", "90분":"90分钟", "25분 집중 세션":"25分钟专注时段", "50분 집중 세션":"50分钟专注时段", "90분 집중 세션":"90分钟专注时段"}
  };
  // Complete the translations for interface copy that was previously left in Korean.
  const missingTranslations = {
    en: {
      "당신만의 방식으로 집중하세요.": "Focus in your own way.",
      "당신만의 분위기를 만들어 보세요.": "Create your own atmosphere.",
      "모든 사운드는 기기에서 직접 생성되어 끊김 없이 재생돼요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "All sounds are generated seamlessly on your device for uninterrupted playback. Start at a low volume with headphones.",
      "대기 중": "Standby", "불러오는 중...": "Loading...", "재생 중": "Playing",
      "음소거 전환": "Toggle mute", "집중 시작 시 자동 재생": "Auto-play on focus start", "켜짐": "On", "꺼짐": "Off",
      "배경 · 시작일 설정": "Background & start date",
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
      "모든 사운드는 기기에서 직접 생성되어 끊김 없이 재생돼요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "すべてのサウンドは端末上で直接生成され、途切れなく再生されます。イヤホン使用時は小さい音量から始めてください。",
      "대기 중": "待機中", "불러오는 중...": "読み込み中...", "재생 중": "再生中",
      "음소거 전환": "ミュート切替", "집중 시작 시 자동 재생": "集中開始時に自動再生", "켜짐": "オン", "꺼짐": "オフ",
      "배경 · 시작일 설정": "背景・開始日設定",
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
      "모든 사운드는 기기에서 직접 생성되어 끊김 없이 재생돼요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "所有音效均由设备直接生成，播放流畅不中断。使用耳机时请从较低音量开始。",
      "대기 중": "待机中", "불러오는 중...": "加载中...", "재생 중": "播放中",
      "음소거 전환": "切换静音", "집중 시작 시 자동 재생": "开始专注时自动播放", "켜짐": "开启", "꺼짐": "关闭",
      "배경 · 시작일 설정": "背景与开始日期",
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
    en: {"스톱워치 시작":"Start stopwatch", "스톱워치 준비 완료":"Stopwatch ready", "구간 기록":"Lap", "스톱워치 구간 기록":"Stopwatch lap records", "구간 기록을 삭제했어요.":"Lap record deleted.", "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.":"Press the stop button to finish and save a stopwatch session. Study time is tracked while it runs.", "타이머 초기화":"Reset timer", "스톱워치 초기화":"Reset stopwatch", "시간 초기화":"Time reset", "세션을 종료했어요":"Session ended", "세션을 기록했어요":"Session saved", "30초 이하의 기록은 저장하지 않았어요.":"Sessions of 30 seconds or less are not saved.", "기록할 공부 시간이 없어요.":"There is no study time to save.", "공부 시간을 저장했어요. 잘했어요!":"Study time saved. Well done!", "진행 중인 세션을 먼저 종료하거나 초기화해 주세요.":"Finish or reset the current session first.", "모드를 바꾸려면 먼저 일시정지해 주세요.":"Pause before switching modes.", "시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.":"Reset the current session before changing the duration.", "한 시간의 집중을 채웠어요 · 다음 달 주기로 이어져요":"One hour of focus completed · continuing into the next lunar cycle"},
    ja: {"스톱워치 시작":"ストップウォッチを開始", "스톱워치 준비 완료":"ストップウォッチの準備完了", "구간 기록":"ラップ", "스톱워치 구간 기록":"ストップウォッチのラップ記録", "구간 기록을 삭제했어요.":"ラップ記録を削除しました。", "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.":"停止ボタンを押すと計測を終了して記録します。計測中も学習時間は記録されます。", "타이머 초기화":"タイマーをリセット", "스톱워치 초기화":"ストップウォッチをリセット", "시간 초기화":"時間をリセット", "세션을 종료했어요":"セッションを終了しました", "세션을 기록했어요":"セッションを記録しました", "30초 이하의 기록은 저장하지 않았어요.":"30秒以下のセッションは保存されません。", "기록할 공부 시간이 없어요.":"記録する学習時間がありません。", "공부 시간을 저장했어요. 잘했어요!":"学習時間を保存しました。お疲れさま！", "진행 중인 세션을 먼저 종료하거나 초기화해 주세요.":"進行中のセッションを終了またはリセットしてください。", "모드를 바꾸려면 먼저 일시정지해 주세요.":"モードを切り替える前に一時停止してください。", "시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.":"時間を変更する前に現在のセッションをリセットしてください。", "한 시간의 집중을 채웠어요 · 다음 달 주기로 이어져요":"1時間の集中を達成しました · 次の月のサイクルへ続きます"},
    zh: {"스톱워치 시작":"开始秒表", "스톱워치 준비 완료":"秒表已准备就绪", "구간 기록":"计次", "스톱워치 구간 기록":"秒表计次记录", "구간 기록을 삭제했어요.":"已删除计次记录。", "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.":"点击停止按钮结束并保存计时。计时过程中也会累计学习时长。", "타이머 초기화":"重置计时器", "스톱워치 초기화":"重置秒表", "시간 초기화":"时间已重置", "세션을 종료했어요":"时段已结束", "세션을 기록했어요":"时段已记录", "30초 이하의 기록은 저장하지 않았어요.":"少于或等于30秒的时段不会保存。", "기록할 공부 시간이 없어요.":"没有可保存的学习时长。", "공부 시간을 저장했어요. 잘했어요!":"学习时长已保存，做得好！", "진행 중인 세션을 먼저 종료하거나 초기화해 주세요.":"请先结束或重置当前时段。", "모드를 바꾸려면 먼저 일시정지해 주세요.":"请先暂停，再切换模式。", "시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.":"更改时长前，请先重置当前时段。", "한 시간의 집중을 채웠어요 · 다음 달 주기로 이어져요":"已专注满一小时 · 继续进入下一个月相周期"}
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
      "게시 완료": "Posted",
      "기록됨": "Recorded",
      "기록 없음": "No records",
      "1. 표지 이미지": "1. Cover image",
      "표지 다운로드": "Download cover",
      "2. 상세 공부 리포트": "2. Detailed study report",
      "리포트 다운로드": "Download report",
      "두 이미지 다운로드": "Download both images",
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
      "게시 완료": "投稿完了",
      "기록됨": "記録あり",
      "기록 없음": "記録なし",
      "1. 표지 이미지": "1. 表紙画像",
      "표지 다운로드": "表紙をダウンロード",
      "2. 상세 공부 리포트": "2. 詳細学習レポート",
      "리포트 다운로드": "レポートをダウンロード",
      "두 이미지 다운로드": "両方の画像をダウンロード",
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
      "게시 완료": "已发布",
      "기록됨": "已记录",
      "기록 없음": "暂无记录",
      "1. 표지 이미지": "1. 封面图片",
      "표지 다운로드": "下载封面",
      "2. 상세 공부 리포트": "2. 详细学习报告",
      "리포트 다운로드": "下载报告",
      "두 이미지 다운로드": "下载两张图片",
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
  const pomodoroImmersionTranslations = {
    en: {
      "자동 몰입": "Immersion",
      "화면을 터치하면 컨트롤이 다시 나타나요": "Tap anywhere to show controls",
      "포모도로": "Pomodoro",
      "포모도로 시작": "Start Pomodoro",
      "휴식 이어서": "Resume break",
      "휴식 건너뛰기": "Skip break",
      "포모도로 루틴 선택": "Choose Pomodoro routine",
      "포모도로 루틴 추가": "Add Pomodoro routine",
      "집중(분)": "Focus(m)",
      "휴식(분)": "Break(m)",
      "횟수(0=∞)": "Rounds(0=∞)",
      "집중 시간(분)": "Focus minutes",
      "휴식 시간(분)": "Break minutes",
      "라운드 횟수(0은 무한)": "Round count (0 for unlimited)",
      "추가": "Add",
      "집중 시작 4초 후 화면이 자동으로 비워져요.": "Controls will fade cleanly 4 seconds after starting.",
      "자동 몰입 모드를 껐어요.": "Immersion mode turned off.",
      "잠시 숨을 돌리는 휴식 시간이에요": "Take a quiet break and breathe",
      "집중 라운드 완료! 휴식을 시작해요.": "Focus round complete! Starting your break.",
      "휴식 완료! 다음 집중을 시작해요.": "Break is over! Starting the next focus round.",
      "포모도로 루틴을 추가했어요.": "Pomodoro routine added.",
      "포모도로 루틴을 삭제했어요.": "Pomodoro routine deleted.",
      "포모도로 준비 완료": "Pomodoro ready",
      "휴식을 멈추고 준비 상태로 돌아왔어요": "Stopped break and returned to ready state",
      "집중 1~180분, 휴식 1~60분, 횟수 0~12회로 입력해 주세요.": "Enter 1–180 focus min, 1–60 break min, and 0–12 rounds.",
      "기본 루틴은 최소 1개 이상 남겨 주세요.": "Keep at least one Pomodoro routine.",
      "휴식 중 · 어깨를 풀고 잠시 눈을 쉬어 주세요": "Resting · relax your shoulders and eyes"
    },
    ja: {
      "자동 몰입": "自動没入",
      "화면을 터치하면 컨트롤이 다시 나타나요": "画面をタップすると操作が表示されます",
      "포모도로": "ポモドーロ",
      "포모도로 시작": "ポモドーロ開始",
      "휴식 이어서": "休憩を再開",
      "휴식 건너뛰기": "休憩をスキップ",
      "포모도로 루틴 선택": "ポモドーロルーティン選択",
      "포모도로 루틴 추가": "ポモドーロルーティン追加",
      "집중(분)": "集中(分)",
      "휴식(분)": "休憩(分)",
      "횟수(0=∞)": "回数(0=∞)",
      "집중 시간(분)": "集中時間(分)",
      "휴식 시간(분)": "休憩時間(分)",
      "라운드 횟수(0은 무한)": "ラウンド回数（0で無制限）",
      "추가": "追加",
      "집중 시작 4초 후 화면이 자동으로 비워져요.": "開始4秒後に画面の操作ボタンが自動でフェードアウトします。",
      "자동 몰입 모드를 껐어요.": "自動没入モードをオフにしました。",
      "잠시 숨을 돌리는 휴식 시간이에요": "ひと息つく休憩時間です",
      "집중 라운드 완료! 휴식을 시작해요.": "集中ラウンド完了！休憩を始めます。",
      "휴식 완료! 다음 집중을 시작해요.": "休憩終了！次の集中を始めます。",
      "포모도로 루틴을 추가했어요.": "ポモドーロルーティンを追加しました。",
      "포모도로 루틴을 삭제했어요.": "ポモドーロルーティンを削除しました。",
      "포모도로 준비 완료": "ポモドーロ準備完了",
      "휴식을 멈추고 준비 상태로 돌아왔어요": "休憩を終了して準備状態に戻りました",
      "집중 1~180분, 휴식 1~60분, 횟수 0~12회로 입력해 주세요.": "集中1〜180分、休憩1〜60分、回数0〜12回で入力してください。",
      "기본 루틴은 최소 1개 이상 남겨 주세요.": "ルーティンは少なくとも1つ残してください。",
      "휴식 중 · 어깨를 풀고 잠시 눈을 쉬어 주세요": "休憩中 · 肩の力を抜いて目を休めましょう"
    },
    zh: {
      "자동 몰입": "自动沉浸",
      "화면을 터치하면 컨트롤이 다시 나타나요": "轻触屏幕即可显示控制栏",
      "포모도로": "番茄钟",
      "포모도로 시작": "开始番茄钟",
      "휴식 이어서": "继续休息",
      "휴식 건너뛰기": "跳过休息",
      "포모도로 루틴 선택": "选择番茄钟计划",
      "포모도로 루틴 추가": "添加番茄钟计划",
      "집중(분)": "专注(分)",
      "휴식(분)": "休息(分)",
      "횟수(0=∞)": "轮数(0=∞)",
      "집중 시간(분)": "专注时间(分)",
      "휴식 시간(분)": "休息时间(分)",
      "라운드 횟수(0은 무한)": "轮数（0表示无限）",
      "추가": "添加",
      "집중 시작 4초 후 화면이 자동으로 비워져요.": "开始专注 4 秒后将自动淡出界面控件。",
      "자동 몰입 모드를 껐어요.": "已关闭自动沉浸模式。",
      "잠시 숨을 돌리는 휴식 시간이에요": "稍微放松一下，进入休息时间",
      "집중 라운드 완료! 휴식을 시작해요.": "本轮专注完成！开始休息。",
      "휴식 완료! 다음 집중을 시작해요.": "休息结束！开始下一轮专注。",
      "포모도로 루틴을 추가했어요.": "已添加番茄钟计划。",
      "포모도로 루틴을 삭제했어요.": "已删除番茄钟计划。",
      "포모도로 준비 완료": "番茄钟已准备就绪",
      "휴식을 멈추고 준비 상태로 돌아왔어요": "已结束休息并返回准备状态",
      "집중 1~180분, 휴식 1~60분, 횟수 0~12회로 입력해 주세요.": "请输入 1–180 专注分钟、1–60 休息分钟和 0–12 轮数。",
      "기본 루틴은 최소 1개 이상 남겨 주세요.": "请至少保留一个番茄钟计划。",
      "휴식 중 · 어깨를 풀고 잠시 눈을 쉬어 주세요": "休息中 · 放松肩膀，闭眼歇一歇"
    }
  };
  const recordsRedesignTranslations = {
    en: {
      "학습 리포트": "Study report",
      "오늘": "Today",
      "주간": "Week",
      "월간": "Month",
      "기록 조회 기간": "Report range",
      "이전 기간": "Previous period",
      "다음 기간": "Next period",
      "시간대별 집중": "Hourly focus",
      "요일별 집중": "Daily focus",
      "월간 집중 캘린더": "Monthly calendar",
      "과목별 비중": "Subject breakdown",
      "시간대별 공부 막대 그래프": "Hourly focus bar chart",
      "주간 집중": "Week focus",
      "월간 집중": "Month focus",
      "선택일 집중": "Day focus",
      "일 평균": "Daily avg",
      "집중 일수": "Active days",
      "집중 과목": "Subjects",
      "시간별 막대를 눌러 자세히 볼 수 있어요": "Tap any bar for details",
      "날짜를 눌러 집중 시간을 확인하세요": "Tap a day to view focus time",
      "이 기간에는 기록이 없어요. 첫 집중을 시작해 보세요.": "No records for this period yet. Start a focus session!",
      "이 날의 집중 기록이 아직 없어요.": "No focus sessions recorded on this day.",
      "포모도로": "Pomodoro",
      "몰입": "Immerse",
      "방해금지": "DND",
      "방해금지 모드": "Do Not Disturb",
      "시작 즉시 몰입 화면으로 전환해요.": "Immersion now engages immediately when you start.",
      "몰입 모드를 껐어요.": "Immersion mode turned off.",
      "폰의 방해금지 모드를 켰어요.": "Phone Do Not Disturb enabled.",
      "방해금지 모드를 껐어요.": "Phone Do Not Disturb disabled.",
      "방해금지 권한을 허용한 뒤 다시 눌러 주세요.": "Allow Do Not Disturb access in settings, then tap again.",
      "iOS 정책상 앱에서 방해금지 모드를 직접 켜고 끌 수 없어, 아이폰 설정 → 집중 모드에서 연결해 주세요.": "iOS does not allow apps to toggle Focus/DND directly. Use Settings → Focus or Shortcuts.",
      "웹 브라우저에서는 기기의 방해금지 모드를 직접 제어할 수 없어요.": "Web browsers cannot control your device's Do Not Disturb mode.",
      "집중 중": "Focusing",
      "휴식 중": "On a break",
      "종료 예정": "Ends",
      "백그라운드 집중 시간이 기록되었어요!": "Background study time saved!",
      "휴식 시간이 끝났어요. 다음 집중을 시작해요!": "Break finished. Time for the next focus round!"
    },
    ja: {
      "학습 리포트": "学習レポート",
      "오늘": "今日",
      "주간": "週間",
      "월간": "月間",
      "기록 조회 기간": "表示期間",
      "이전 기간": "前の期間",
      "다음 기간": "次の期間",
      "시간대별 집중": "時間帯別の集中",
      "요일별 집중": "曜日別の集中",
      "월간 집중 캘린더": "月間集中カレンダー",
      "과목별 비중": "科目別の割合",
      "시간대별 공부 막대 그래프": "時間帯別の学習棒グラフ",
      "주간 집중": "週間集中",
      "월간 집중": "月間集中",
      "선택일 집중": "選択日の集中",
      "일 평균": "1日平均",
      "집중 일수": "集中日数",
      "집중 과목": "学習科目",
      "시간별 막대를 눌러 자세히 볼 수 있어요": "棒をタップして詳細を確認できます",
      "날짜를 눌러 집중 시간을 확인하세요": "日付をタップして集中時間を確認",
      "이 기간에는 기록이 없어요. 첫 집중을 시작해 보세요.": "この期間の記録はまだありません。最初の集中を始めましょう。",
      "이 날의 집중 기록이 아직 없어요.": "この日の集中記録はまだありません。",
      "몰입": "没入",
      "방해금지": "おやすみ",
      "방해금지 모드": "おやすみモード",
      "시작 즉시 몰입 화면으로 전환해요.": "開始と同時に没入モードへ切り替わります。",
      "몰입 모드를 껐어요.": "没入モードをオフにしました。",
      "폰의 방해금지 모드를 켰어요.": "端末のおやすみモードをオンにしました。",
      "방해금지 모드를 껐어요.": "端末のおやすみモードをオフにしました。",
      "방해금지 권한을 허용한 뒤 다시 눌러 주세요.": "設定でおやすみモードの権限を許可してからもう一度タップしてください。",
      "iOS 정책상 앱에서 방해금지 모드를 직접 켜고 끌 수 없어, 아이폰 설정 → 집중 모드에서 연결해 주세요.": "iOSの仕様によりアプリから集中モードを直接切り替えられません。設定→集中モードまたはショートカットをご利用ください。",
      "웹 브라우저에서는 기기의 방해금지 모드를 직접 제어할 수 없어요.": "Webブラウザからはおやすみモードを制御できません。",
      "집중 중": "集中中",
      "휴식 중": "休憩中",
      "종료 예정": "終了予定",
      "백그라운드 집중 시간이 기록되었어요!": "バックグラウンド中の集中時間を記録しました！",
      "휴식 시간이 끝났어요. 다음 집중을 시작해요!": "休憩が終了しました。次の集中を始めましょう！"
    },
    zh: {
      "학습 리포트": "学习报告",
      "오늘": "今日",
      "주간": "本周",
      "월간": "本月",
      "기록 조회 기간": "统计周期",
      "이전 기간": "上一周期",
      "다음 기간": "下一周期",
      "시간대별 집중": "分时段专注",
      "요일별 집중": "每日专注",
      "월간 집중 캘린더": "月度专注日历",
      "과목별 비중": "各科目占比",
      "시간대별 공부 막대 그래프": "分时段学习柱状图",
      "주간 집중": "本周专注",
      "월간 집중": "本月专注",
      "선택일 집중": "当日专注",
      "일 평균": "日均专注",
      "집중 일수": "专注天数",
      "집중 과목": "学习科目",
      "시간별 막대를 눌러 자세히 볼 수 있어요": "点击柱条可查看详情",
      "날짜를 눌러 집중 시간을 확인하세요": "点击日期查看当日专注时长",
      "이 기간에는 기록이 없어요. 첫 집중을 시작해 보세요.": "该时段还没有记录，开始你的第一次专注吧。",
      "이 날의 집중 기록이 아직 없어요.": "这一天还没有专注记录。",
      "몰입": "沉浸",
      "방해금지": "勿扰",
      "방해금지 모드": "勿扰模式",
      "시작 즉시 몰입 화면으로 전환해요.": "开始专注时将立即进入沉浸模式。",
      "몰입 모드를 껐어요.": "已关闭沉浸模式。",
      "폰의 방해금지 모드를 켰어요.": "已开启手机勿扰模式。",
      "방해금지 모드를 껐어요.": "已关闭手机勿扰模式。",
      "방해금지 권한을 허용한 뒤 다시 눌러 주세요.": "请在设置中允许勿扰权限后再试。",
      "iOS 정책상 앱에서 방해금지 모드를 직접 켜고 끌 수 없어, 아이폰 설정 → 집중 모드에서 연결해 주세요.": "受限于 iOS 系统机制，应用无法直接开关勿扰模式，请在“设置 → 专注模式”中设置联动。",
      "웹 브라우저에서는 기기의 방해금지 모드를 직접 제어할 수 없어요.": "网页浏览器无法控制设备勿扰模式。",
      "집중 중": "专注中",
      "휴식 중": "休息中",
      "종료 예정": "预计结束",
      "백그라운드 집중 시간이 기록되었어요!": "已保存后台专注时长！",
      "휴식 시간이 끝났어요. 다음 집중을 시작해요!": "休息结束，准备开始下一轮专注！"
    }
  };
  Object.assign(translations, dynamicCopy.en, completeTranslations.en, pomodoroImmersionTranslations.en, recordsRedesignTranslations.en);
  Object.assign(extraTranslations.ja, dynamicCopy.ja, completeTranslations.ja, pomodoroImmersionTranslations.ja, recordsRedesignTranslations.ja);
  Object.assign(extraTranslations.zh, dynamicCopy.zh, completeTranslations.zh, pomodoroImmersionTranslations.zh, recordsRedesignTranslations.zh);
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
  function formatDeleteLapConfirm(label) {
    if (currentLanguage === "en") return `Delete lap '${label}'?`;
    if (currentLanguage === "ja") return `「${label}」のラップ記録を削除しますか？`;
    if (currentLanguage === "zh") return `要删除“${label}”计次记录吗？`;
    return `'${label}' 구간 기록을 삭제할까요?`;
  }
  function formatPomodoroChipLabel(preset) {
    const f = Number(preset.focusMinutes || 25);
    const b = Number(preset.breakMinutes || 5);
    const r = Number(preset.rounds || 0);
    const roundStr = r === 0 ? "∞" : currentLanguage === "en" ? `${r}x` : currentLanguage === "zh" ? `${r}轮` : `${r}회`;
    return `${f}/${b} · ${roundStr}`;
  }
  function formatPomodoroRoundPrefix(round, rounds, isBreak) {
    if (currentLanguage === "en") {
      const noun = isBreak ? "Break" : "Round";
      return rounds > 0 ? `${noun} ${round}/${rounds}` : `${noun} ${round}`;
    }
    if (currentLanguage === "ja") {
      const noun = isBreak ? "休憩" : "ラウンド";
      return rounds > 0 ? `${round}/${rounds} ${noun}` : `${round} ${noun}`;
    }
    if (currentLanguage === "zh") {
      const noun = isBreak ? "休息" : "专注";
      return rounds > 0 ? `${noun} ${round}/${rounds}` : `${noun} 第${round}轮`;
    }
    const noun = isBreak ? "휴식" : "라운드";
    return rounds > 0 ? `${round}/${rounds} ${noun}` : `${round}${noun}`;
  }
  function formatPomodoroFocusStartToast(round, rounds) {
    const prefix = formatPomodoroRoundPrefix(round, rounds, false);
    if (currentLanguage === "en") return `${prefix} · Starting focus now.`;
    if (currentLanguage === "ja") return `${prefix} · 集中を始めましょう。`;
    if (currentLanguage === "zh") return `${prefix} · 开始新一轮专注。`;
    return `${prefix} · 다음 집중을 시작해요.`;
  }
  function formatPomodoroCompleteToast(rounds) {
    if (rounds > 0) {
      if (currentLanguage === "en") return `Completed all ${rounds} Pomodoro rounds! 🎉`;
      if (currentLanguage === "ja") return `ポモドーロ ${rounds}ラウンドを完了しました！🎉`;
      if (currentLanguage === "zh") return `已完成全部 ${rounds} 轮番茄钟！🎉`;
      return `포모도로 ${rounds}라운드를 모두 마쳤어요! 🎉`;
    }
    return translateText("세션 완료! 잘했어요 🎉");
  }
  function formatDeletePomodoroConfirm(label) {
    if (currentLanguage === "en") return `Delete Pomodoro routine '${label}'?`;
    if (currentLanguage === "ja") return `「${label}」のポモドーロルーティンを削除しますか？`;
    if (currentLanguage === "zh") return `要删除“${label}”番茄钟计划吗？`;
    return `'${label}' 포모도로 루틴을 삭제할까요?`;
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
      if(node.parentElement?.closest(".brand-mark, h1, .intro-title, #introGreeting, #introMakerCredit, script, style, [data-ko][data-en], #subjectChoices, #durationRow, #pomodoroRow, #presetMinutesSelect, #stopwatchLapRow, #subjectRecords, #timelineLegend, #recordsChartBody, #todayLabel, #recordsChartReadout, #todayMinutes, #sessionCount, #streakCount, #recordsSubjectMeta, #footprintPhotoName, #footprintSettingsSummary")) return;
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
    if (typeof renderPresetMinutesSelectOptions === "function") renderPresetMinutesSelectOptions();
    if (typeof syncModeDurationVisibility === "function") syncModeDurationVisibility();
    if ($("sessionLabel")) $("sessionLabel").textContent = translateText(mode === "stopwatch" ? "스톱워치" : mode === "pomodoro" ? "포모도로" : "집중 세션");
    if ($("startText")) {
      $("startText").textContent = breathingStartedAt !== null || breathingPaused
        ? translateText("심호흡 건너뛰기")
        : timerInterval !== null
          ? translateText("일시정지")
          : mode === "pomodoro"
            ? translateText(pomodoroPhase === "break" ? "휴식 이어서" : "포모도로 시작")
            : translateText(mode === "timer" ? "집중 시작" : "스톱워치 시작");
    }
    if ($("resetBtn")) $("resetBtn").setAttribute("aria-label", translateText(mode === "stopwatch" ? "스톱워치 초기화" : "타이머 초기화"));
    if ($("timerStatus")) $("timerStatus").textContent = typeof lastStatusFormatter === "function" ? lastStatusFormatter() : translateText(lastStatusText);
    if ($("moonCaption") && lastMoonCaption) {
      lastMoonCaption = "";
      if (typeof updateTimerDisplay === "function") updateTimerDisplay();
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
    if (typeof renderPomodoroPresets === "function") renderPomodoroPresets();
    if (typeof syncImmersionUi === "function") syncImmersionUi();
    if (typeof syncDndUi === "function") syncDndUi();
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
  const SUBJECT_PRESETS_KEY = "still-focus-presets-by-subject-v1";
  const POMODORO_PRESETS_KEY = "still-pomodoro-presets-v1";
  const POMODORO_ACTIVE_KEY = "still-pomodoro-active-v1";
  const IMMERSION_KEY = "still-immersion-mode-v1";
  const ACTIVE_SESSION_KEY = "still-active-session-v1";
  const NOTIFICATION_END_ID = 99101;
  const DEFAULT_PRESET_MINUTES = [5, 10, 30, 60];
  const DEFAULT_POMODORO_PRESETS = [
    { focusMinutes: 25, breakMinutes: 5, rounds: 4 },
    { focusMinutes: 50, breakMinutes: 10, rounds: 4 },
    { focusMinutes: 25, breakMinutes: 5, rounds: 0 }
  ];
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
  function defaultDurationPresets() {
    return DEFAULT_PRESET_MINUTES.map(minutes => ({ name: `${minutes}분`, minutes }));
  }
  function loadLegacyOrDefaultPresets() {
    try {
      const storedV2 = localStorage.getItem(PRESET_KEY);
      if (storedV2 !== null) {
        return normalizeDurationPresets(JSON.parse(storedV2));
      }
      const defaults = defaultDurationPresets();
      const legacyRaw = localStorage.getItem(LEGACY_PRESET_KEY);
      const legacy = legacyRaw ? JSON.parse(legacyRaw) : [];
      return normalizeDurationPresets([...defaults, ...(Array.isArray(legacy) ? legacy : [])]);
    } catch {
      return defaultDurationPresets();
    }
  }
  function loadSubjectPresetsMap() {
    const seedList = loadLegacyOrDefaultPresets();
    const map = {};
    try {
      const raw = localStorage.getItem(SUBJECT_PRESETS_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        Object.entries(parsed).forEach(([subjectId, list]) => {
          map[subjectId] = normalizeDurationPresets(list);
        });
      }
    } catch {}
    let changed = false;
    state.subjects.forEach(subject => {
      if (!Object.prototype.hasOwnProperty.call(map, subject.id)) {
        map[subject.id] = seedList.map(preset => ({ ...preset }));
        changed = true;
      }
    });
    if (changed) {
      try { localStorage.setItem(SUBJECT_PRESETS_KEY, JSON.stringify(map)); } catch {}
    }
    return map;
  }
  let subjectPresetsMap = loadSubjectPresetsMap();
  const subjectSelectedPresets = {};
  function getSubjectPresets(subjectId = selectedSubjectId) {
    const id = subjectId || state.subjects[0]?.id || "other";
    if (!Object.prototype.hasOwnProperty.call(subjectPresetsMap, id)) {
      subjectPresetsMap[id] = defaultDurationPresets();
      saveSubjectPresetsMap();
    }
    return subjectPresetsMap[id];
  }
  function saveSubjectPresetsMap() {
    Object.keys(subjectPresetsMap).forEach(id => {
      subjectPresetsMap[id] = normalizeDurationPresets(subjectPresetsMap[id]);
    });
    try { localStorage.setItem(SUBJECT_PRESETS_KEY, JSON.stringify(subjectPresetsMap)); } catch {}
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
  let endAt = null;
  let sessionActive = false;
  let sessionSubjectId = null;
  let lastTrackedElapsed = 0;
  let sessionLedger = [];
  let stopwatchLaps = [];
  function normalizePomodoroPreset(item) {
    if (!item || typeof item !== "object") return null;
    const focusMinutes = Number(item.focusMinutes);
    const breakMinutes = Number(item.breakMinutes);
    const rounds = Number(item.rounds || 0);
    if (!Number.isInteger(focusMinutes) || focusMinutes < 1 || focusMinutes > 180) return null;
    if (!Number.isInteger(breakMinutes) || breakMinutes < 1 || breakMinutes > 60) return null;
    if (!Number.isInteger(rounds) || rounds < 0 || rounds > 12) return null;
    return { focusMinutes, breakMinutes, rounds };
  }
  function normalizePomodoroPresets(list) {
    if (!Array.isArray(list)) return DEFAULT_POMODORO_PRESETS.map(p => ({ ...p }));
    const seen = new Set();
    const cleaned = [];
    list.forEach(item => {
      const normalized = normalizePomodoroPreset(item);
      if (!normalized) return;
      const key = `${normalized.focusMinutes}/${normalized.breakMinutes}/${normalized.rounds}`;
      if (seen.has(key)) return;
      seen.add(key);
      cleaned.push(normalized);
    });
    return cleaned.length ? cleaned : DEFAULT_POMODORO_PRESETS.map(p => ({ ...p }));
  }
  function loadPomodoroPresets() {
    try {
      const raw = localStorage.getItem(POMODORO_PRESETS_KEY);
      return raw ? normalizePomodoroPresets(JSON.parse(raw)) : DEFAULT_POMODORO_PRESETS.map(p => ({ ...p }));
    } catch {
      return DEFAULT_POMODORO_PRESETS.map(p => ({ ...p }));
    }
  }
  let pomodoroPresets = loadPomodoroPresets();
  function savePomodoroPresets() {
    pomodoroPresets = normalizePomodoroPresets(pomodoroPresets);
    try { localStorage.setItem(POMODORO_PRESETS_KEY, JSON.stringify(pomodoroPresets)); } catch {}
  }
  function loadActivePomodoroConfig() {
    try {
      const parsed = normalizePomodoroPreset(JSON.parse(localStorage.getItem(POMODORO_ACTIVE_KEY) || "null"));
      return parsed || { ...pomodoroPresets[0] };
    } catch {
      return { ...pomodoroPresets[0] };
    }
  }
  let pomodoroConfig = loadActivePomodoroConfig();
  function saveActivePomodoroConfig() {
    try { localStorage.setItem(POMODORO_ACTIVE_KEY, JSON.stringify(pomodoroConfig)); } catch {}
  }
  let pomodoroPhase = "focus";
  let pomodoroRound = 1;
  let pomodoroSoundPausedForBreak = false;

  function loadImmersionEnabled() {
    try {
      const raw = localStorage.getItem(IMMERSION_KEY);
      return raw === null ? true : raw === "1";
    } catch {
      return true;
    }
  }
  let immersionEnabled = loadImmersionEnabled();
  let immersionIdleTimer = null;
  let lastImmersionMousePos = { x: -1, y: -1 };
  function canImmerseNow() {
    return immersionEnabled &&
      document.body.dataset.activeScreen === "focus" &&
      (timerInterval !== null || breathingStartedAt !== null);
  }
  function setImmersed(active) {
    const engaged = Boolean(active && canImmerseNow());
    document.body.classList.toggle("is-immersed", engaged);
    const hint = $("immersionHint");
    if (hint) hint.setAttribute("aria-hidden", String(!engaged));
  }
  function cancelImmersion() {
    if (immersionIdleTimer !== null) {
      clearTimeout(immersionIdleTimer);
      immersionIdleTimer = null;
    }
    setImmersed(false);
  }
  function scheduleImmersion(immediate = false) {
    if (immersionIdleTimer !== null) {
      clearTimeout(immersionIdleTimer);
      immersionIdleTimer = null;
    }
    if (!canImmerseNow()) return;
    if (immediate) {
      setImmersed(true);
      return;
    }
    immersionIdleTimer = setTimeout(() => {
      immersionIdleTimer = null;
      setImmersed(true);
    }, 3500);
  }
  function wakeImmersionControls() {
    if (document.body.classList.contains("is-immersed")) {
      setImmersed(false);
    }
    if (canImmerseNow()) scheduleImmersion(false);
    else if (immersionIdleTimer !== null) {
      clearTimeout(immersionIdleTimer);
      immersionIdleTimer = null;
    }
  }
  function syncImmersionUi() {
    const btn = $("immersionToggleBtn");
    const label = $("immersionToggleLabel");
    if (btn) {
      btn.classList.toggle("active", immersionEnabled);
      btn.setAttribute("aria-pressed", String(immersionEnabled));
    }
    if (label) label.textContent = translateText("몰입");
  }

  function getCapacitorPlatform() {
    return window.Capacitor?.getPlatform?.() || "web";
  }
  function getStillSystemPlugin() {
    return window.Capacitor?.Plugins?.StillSystem || null;
  }
  function getLocalNotificationsPlugin() {
    return window.Capacitor?.Plugins?.LocalNotifications || null;
  }
  let dndState = { active: false, supported: false, granted: false, platform: getCapacitorPlatform() };
  function syncDndUi() {
    const btn = $("dndToggleBtn");
    const label = $("dndToggleLabel");
    if (btn) {
      btn.classList.toggle("active", Boolean(dndState.active));
      btn.setAttribute("aria-pressed", String(Boolean(dndState.active)));
      btn.setAttribute("aria-label", translateText("방해금지 모드"));
    }
    if (label) label.textContent = translateText("방해금지");
  }
  async function refreshDndStatus() {
    const plugin = getStillSystemPlugin();
    const platform = getCapacitorPlatform();
    if (!plugin || typeof plugin.getDndStatus !== "function") {
      dndState = { active: false, supported: false, granted: false, platform };
      syncDndUi();
      return;
    }
    try {
      const res = await plugin.getDndStatus();
      if (res && typeof res === "object") {
        dndState = {
          active: Boolean(res.active),
          supported: Boolean(res.supported),
          granted: Boolean(res.granted),
          platform: res.platform || platform
        };
        syncDndUi();
      }
    } catch {}
  }
  async function toggleDndMode() {
    const plugin = getStillSystemPlugin();
    const platform = getCapacitorPlatform();
    if (platform === "ios") {
      showToast(translateText("iOS 정책상 앱에서 방해금지 모드를 직접 켜고 끌 수 없어, 아이폰 설정 → 집중 모드에서 연결해 주세요."));
      syncDndUi();
      return;
    }
    if (!plugin || typeof plugin.setDndEnabled !== "function") {
      showToast(translateText("웹 브라우저에서는 기기의 방해금지 모드를 직접 제어할 수 없어요."));
      syncDndUi();
      return;
    }
    try {
      const next = !dndState.active;
      const res = await plugin.setDndEnabled({ enabled: next });
      dndState = {
        active: Boolean(res?.active),
        supported: Boolean(res?.supported),
        granted: Boolean(res?.granted),
        platform: res?.platform || platform
      };
      syncDndUi();
      if (!dndState.supported) {
        showToast(translateText("웹 브라우저에서는 기기의 방해금지 모드를 직접 제어할 수 없어요."));
      } else if (!dndState.granted) {
        showToast(translateText("방해금지 권한을 허용한 뒤 다시 눌러 주세요."));
      } else {
        showToast(translateText(dndState.active ? "폰의 방해금지 모드를 켰어요." : "방해금지 모드를 껐어요."));
      }
    } catch {
      showToast(translateText("방해금지 권한을 허용한 뒤 다시 눌러 주세요."));
    }
  }

  let notifPermChecked = false;
  async function ensureNotificationPermission() {
    const ln = getLocalNotificationsPlugin();
    if (ln && typeof ln.checkPermissions === "function") {
      try {
        const status = await ln.checkPermissions();
        if (status?.display === "granted") { notifPermChecked = true; return true; }
        if (!notifPermChecked && status?.display !== "denied" && typeof ln.requestPermissions === "function") {
          notifPermChecked = true;
          const req = await ln.requestPermissions();
          return req?.display === "granted";
        }
        return status?.display === "granted";
      } catch { return false; }
    }
    if (typeof Notification !== "undefined") {
      if (Notification.permission === "granted") return true;
      if (!notifPermChecked && Notification.permission === "default") {
        notifPermChecked = true;
        try { return (await Notification.requestPermission()) === "granted"; } catch { return false; }
      }
    }
    return false;
  }
  function buildOngoingNotificationCopy() {
    const subject = state.subjects.find(s => s.id === (sessionSubjectId || selectedSubjectId));
    const subjectName = getSubjectDisplayName(subject);
    const isBreak = mode === "pomodoro" && pomodoroPhase === "break";
    const title = isBreak
      ? `still. · ${translateText("휴식 중")}`
      : `still. · ${subjectName} ${translateText("집중 중")}`;
    if (mode === "stopwatch") {
      return { title, body: translateText("스톱워치") };
    }
    const locale = { ko: "ko-KR", en: "en-US", ja: "ja-JP", zh: "zh-CN" }[currentLanguage] || "ko-KR";
    const eta = endAt ? new Date(endAt).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }) : "";
    const body = eta ? `${translateText("종료 예정")} ${eta}` : "";
    return { title, body };
  }
  async function syncBackgroundNotifications(backgroundTransition = false) {
    const isRunning = timerInterval !== null;
    const platform = getCapacitorPlatform();
    const stillSys = getStillSystemPlugin();
    const ln = getLocalNotificationsPlugin();

    if (!isRunning) {
      if (stillSys && typeof stillSys.stopOngoingTimer === "function") {
        stillSys.stopOngoingTimer().catch(() => {});
      }
      if (ln && typeof ln.cancel === "function") {
        ln.cancel({ notifications: [{ id: NOTIFICATION_END_ID }] }).catch(() => {});
      }
      return;
    }

    const granted = await ensureNotificationPermission();
    const copy = buildOngoingNotificationCopy();

    if (stillSys && typeof stillSys.startOngoingTimer === "function") {
      const shouldShowOngoing = platform === "android" || (platform === "ios" && backgroundTransition);
      if (shouldShowOngoing) {
        const whenMs = mode === "stopwatch"
          ? Date.now() - currentElapsedSeconds() * 1000
          : (endAt || Date.now() + remainingSeconds * 1000);
        stillSys.startOngoingTimer({
          title: copy.title,
          body: copy.body,
          isCountdown: mode !== "stopwatch",
          whenMs
        }).catch(() => {});
      } else if (platform === "ios" && !backgroundTransition && typeof stillSys.stopOngoingTimer === "function") {
        stillSys.stopOngoingTimer().catch(() => {});
      }
    }

    if (ln && granted && mode !== "stopwatch" && endAt && endAt > Date.now() + 1000) {
      const isBreak = mode === "pomodoro" && pomodoroPhase === "break";
      const endTitle = "still.";
      const endBody = isBreak
        ? translateText("휴식 시간이 끝났어요. 다음 집중을 시작해요!")
        : translateText("집중 시간이 끝났어요");
      try {
        await ln.cancel({ notifications: [{ id: NOTIFICATION_END_ID }] });
        await ln.schedule({
          notifications: [{
            id: NOTIFICATION_END_ID,
            title: endTitle,
            body: endBody,
            schedule: { at: new Date(endAt), allowWhileIdle: true },
            smallIcon: "ic_stat_still"
          }]
        });
      } catch {}
    } else if (ln && typeof ln.cancel === "function") {
      ln.cancel({ notifications: [{ id: NOTIFICATION_END_ID }] }).catch(() => {});
    }
  }
  function notifyWebIfHidden(isBreak = false) {
    if (getCapacitorPlatform() !== "web" || !document.hidden || typeof Notification === "undefined") return;
    if (Notification.permission !== "granted") return;
    try {
      new Notification("still.", {
        body: isBreak
          ? translateText("휴식 시간이 끝났어요. 다음 집중을 시작해요!")
          : translateText("집중 시간이 끝났어요")
      });
    } catch {}
  }

  function saveActiveSessionSnapshot() {
    try {
      const hasLive = timerInterval !== null || sessionActive || (mode === "pomodoro" && (pomodoroPhase === "break" || pomodoroRound > 1));
      if (!hasLive) {
        localStorage.removeItem(ACTIVE_SESSION_KEY);
        return;
      }
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify({
        mode,
        running: timerInterval !== null,
        sessionActive,
        sessionSubjectId: sessionSubjectId || selectedSubjectId,
        selectedSubjectId,
        selectedMinutes,
        selectedPresetLabel,
        selectedPresetCustomName,
        remainingSeconds,
        endAt,
        stopwatchBaseSeconds,
        stopwatchStartedAt,
        lastTrackedElapsed,
        lastSavedWallMs: Date.now(),
        pomodoroPhase,
        pomodoroRound,
        pomodoroConfig
      }));
    } catch {}
  }
  function clearActiveSessionSnapshot() {
    try { localStorage.removeItem(ACTIVE_SESSION_KEY); } catch {}
  }
  function creditOfflineStudyWindow(startMs, endMs, subjectId, trackMode) {
    if (!subjectId || endMs <= startMs) return 0;
    let cursor = startMs;
    let totalCreditedSec = 0;
    while (cursor < endMs) {
      const cursorDate = new Date(cursor);
      const day = dateKey(cursorDate);
      const midnight = new Date(cursorDate.getFullYear(), cursorDate.getMonth(), cursorDate.getDate() + 1).getTime();
      const pieceMs = Math.min(endMs - cursor, midnight - cursor);
      const seconds = pieceMs / 1000;
      if (seconds > 0) {
        const record = ensureDaySubject(day, subjectId);
        record[trackMode] = (record[trackMode] || 0) + seconds;
        state.dailySeconds[day] = (state.dailySeconds[day] || 0) + seconds;
        state.days[day] = Math.floor(state.dailySeconds[day] / 60);
        state.timeSegments.push({ id: `seg-${Date.now()}-${++segmentSequence}`, start: cursor, end: cursor + pieceMs, subjectId, mode: trackMode });
        totalCreditedSec += seconds;
      }
      cursor += pieceMs;
    }
    state.totalMinutes = Math.floor(Object.values(state.dailySeconds).reduce((sum, value) => sum + value, 0) / 60);
    return totalCreditedSec;
  }
  const modeStates = {
    timer: { sessionActive: false, sessionSubjectId: null, lastTrackedElapsed: 0, sessionLedger: [], stopwatchLaps: [], remainingSeconds: 0, timerMinutes: 0 },
    pomodoro: { sessionActive: false, sessionSubjectId: null, lastTrackedElapsed: 0, sessionLedger: [], stopwatchLaps: [], remainingSeconds: pomodoroConfig.focusMinutes * 60, pomodoroPhase: "focus", pomodoroRound: 1 },
    stopwatch: { sessionActive: false, sessionSubjectId: null, lastTrackedElapsed: 0, sessionLedger: [], stopwatchLaps: [], remainingSeconds: 0 }
  };
  function saveCurrentModeState() {
    modeStates[mode] = {
      sessionActive,
      sessionSubjectId,
      lastTrackedElapsed,
      sessionLedger: [...sessionLedger],
      stopwatchLaps: [...stopwatchLaps],
      remainingSeconds,
      timerMinutes: selectedMinutes,
      pomodoroPhase,
      pomodoroRound
    };
  }
  function restoreModeState(targetMode) {
    const saved = modeStates[targetMode] || { sessionActive: false, sessionSubjectId: null, lastTrackedElapsed: 0, sessionLedger: [], stopwatchLaps: [] };
    sessionActive = Boolean(saved.sessionActive);
    sessionSubjectId = saved.sessionSubjectId || null;
    lastTrackedElapsed = Number(saved.lastTrackedElapsed || 0);
    sessionLedger = Array.isArray(saved.sessionLedger) ? [...saved.sessionLedger] : [];
    stopwatchLaps = Array.isArray(saved.stopwatchLaps) ? [...saved.stopwatchLaps] : [];
    if (targetMode === "pomodoro") {
      pomodoroPhase = saved.pomodoroPhase === "break" ? "break" : "focus";
      pomodoroRound = Math.max(1, Number(saved.pomodoroRound || 1));
      const targetMins = pomodoroPhase === "break" ? pomodoroConfig.breakMinutes : pomodoroConfig.focusMinutes;
      selectedMinutes = targetMins;
      remainingSeconds = (saved.sessionActive || pomodoroPhase === "break" || Number(saved.remainingSeconds) > 0)
        ? Math.max(0, Number(saved.remainingSeconds))
        : targetMins * 60;
      if (!saved.sessionActive && pomodoroPhase === "focus" && remainingSeconds === 0) {
        remainingSeconds = targetMins * 60;
      }
    } else if (targetMode === "timer") {
      pomodoroPhase = "focus";
      syncDurationForSelectedSubject();
      if (saved.sessionActive && Number(saved.timerMinutes) > 0) {
        selectedMinutes = Number(saved.timerMinutes);
        remainingSeconds = Math.max(0, Number(saved.remainingSeconds || 0));
      }
    }
  }
  function formatLapClock(totalSeconds) {
    const clean = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const hours = Math.floor(clean / 3600);
    const mins = Math.floor((clean % 3600) / 60);
    const secs = clean % 60;
    return hours > 0
      ? `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
      : `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  function canRecordStopwatchLap() {
    return mode === "stopwatch" && (timerInterval !== null || (sessionActive && currentElapsedSeconds() > 0));
  }
  function updateStopwatchLapUi() {
    const btn = $("stopwatchLapBtn");
    if (!btn) return;
    btn.disabled = !canRecordStopwatchLap();
  }
  function deleteStopwatchLap(index) {
    if (index < 0 || index >= stopwatchLaps.length) return;
    const target = stopwatchLaps[index];
    const label = `#${target.index} · ${formatLapClock(target.totalSeconds)}`;
    triggerHaptic("LIGHT");
    if (!window.confirm(formatDeleteLapConfirm(label))) return;
    stopwatchLaps.splice(index, 1);
    let prevTotal = 0;
    stopwatchLaps = stopwatchLaps.map((lap, idx) => {
      const totalSeconds = Math.max(0, Number(lap.totalSeconds) || 0);
      const splitSeconds = Math.max(0, totalSeconds - prevTotal);
      prevTotal = totalSeconds;
      return { index: idx + 1, totalSeconds, splitSeconds };
    });
    renderStopwatchLaps(false);
    showToast(translateText("구간 기록을 삭제했어요."));
  }
  function syncChipRowFade(row) {
    if (!row) return;
    const overflow = row.scrollWidth - row.clientWidth > 2;
    const fadeLeft = overflow && row.scrollLeft > 2;
    const fadeRight = overflow && (row.scrollLeft + row.clientWidth < row.scrollWidth - 2);
    row.classList.toggle("has-fade-left", fadeLeft);
    row.classList.toggle("has-fade-right", fadeRight);
  }
  function syncAllChipRowFades() {
    [$("subjectChoices"), $("durationRow"), $("pomodoroRow"), $("stopwatchLapRow")].forEach(syncChipRowFade);
  }
  function renderStopwatchLaps(scrollToLatest = true) {
    const row = $("stopwatchLapRow");
    if (!row) return;
    const prevScrollLeft = row.scrollLeft;
    row.replaceChildren();
    stopwatchLaps.forEach((lap, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "stopwatch-lap-chip" + (idx === stopwatchLaps.length - 1 ? " is-latest" : "");
      const totalStr = formatLapClock(lap.totalSeconds);
      const splitStr = formatLapClock(lap.splitSeconds);
      chip.textContent = lap.index > 1 ? `#${lap.index} · ${totalStr} (+${splitStr})` : `#${lap.index} · ${totalStr}`;
      let holdTimer = null;
      let pressX = 0;
      let pressY = 0;
      const cancelHold = () => {
        if (holdTimer !== null) { clearTimeout(holdTimer); holdTimer = null; }
      };
      chip.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        pressX = event.clientX;
        pressY = event.clientY;
        cancelHold();
        holdTimer = setTimeout(() => {
          holdTimer = null;
          deleteStopwatchLap(idx);
        }, 750);
      });
      chip.addEventListener("pointermove", (event) => {
        if (holdTimer === null) return;
        if (Math.hypot(event.clientX - pressX, event.clientY - pressY) > 10) cancelHold();
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach(type => chip.addEventListener(type, cancelHold));
      chip.addEventListener("contextmenu", (event) => event.preventDefault());
      row.appendChild(chip);
    });
    const latestChip = row.lastElementChild;
    if (latestChip) {
      row.scrollLeft = scrollToLatest ? row.scrollWidth : prevScrollLeft;
    }
    requestAnimationFrame(() => syncChipRowFade(row));
    updateStopwatchLapUi();
  }
  function recordStopwatchLap() {
    if (!canRecordStopwatchLap()) return;
    const totalSeconds = currentElapsedSeconds();
    const prevTotal = stopwatchLaps.length ? stopwatchLaps[stopwatchLaps.length - 1].totalSeconds : 0;
    const splitSeconds = Math.max(0, totalSeconds - prevTotal);
    stopwatchLaps.push({
      index: stopwatchLaps.length + 1,
      totalSeconds,
      splitSeconds
    });
    renderStopwatchLaps();
  }
  let segmentSequence = 0;
  const SOUND_KEY = "still-focus-sound-v1";
  let audioCtx = null, sourceNode = null, filterNode = null, gainNode = null;
  let soundOn = false;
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
    if (mode === "pomodoro") {
      if (pomodoroPhase === "break") return 0;
      return Math.max(0, pomodoroConfig.focusMinutes * 60 - remainingSeconds);
    }
    if (mode === "timer") return Math.max(0, selectedMinutes * 60 - remainingSeconds);
    if (stopwatchStartedAt !== null) return stopwatchBaseSeconds + Math.floor((Date.now() - stopwatchStartedAt) / 1000);
    return stopwatchBaseSeconds;
  }
  function triggerHaptic(style = "MEDIUM") {
    try {
      const haptics = window.Capacitor?.Plugins?.Haptics;
      if (haptics && typeof haptics.impact === "function") {
        haptics.impact({ style }).catch(() => {});
        return;
      }
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        const ms = style === "LIGHT" ? 12 : style === "HEAVY" ? 26 : 18;
        navigator.vibrate(ms);
      }
    } catch {}
  }
  function bindButtonHaptic(button, shouldTrigger, style = "MEDIUM") {
    if (!button) return;
    let fired = false;
    button.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      fired = !shouldTrigger || shouldTrigger();
      if (fired) triggerHaptic(style);
    });
    ["pointercancel", "lostpointercapture"].forEach((type) => {
      button.addEventListener(type, () => { fired = false; });
    });
    button.addEventListener("click", () => {
      const hadPointer = fired;
      fired = false;
      if (!hadPointer && (!shouldTrigger || shouldTrigger())) triggerHaptic(style);
    });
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
    if (mode === "pomodoro") {
      const prefix = formatPomodoroRoundPrefix(pomodoroRound, pomodoroConfig.rounds, pomodoroPhase === "break");
      if (pomodoroPhase === "break") {
        caption = `${prefix} · ${translateText("휴식 중 · 어깨를 풀고 잠시 눈을 쉬어 주세요")}`;
      } else {
        caption = `${prefix} · ${translateText(captions)}`;
      }
      const focusCard = $("focusCard");
      if (focusCard) focusCard.classList.toggle("is-break", pomodoroPhase === "break");
      document.body.classList.toggle("pomodoro-break", pomodoroPhase === "break");
      if (caption !== lastMoonCaption || $("moonCaption").textContent !== caption) {
        lastMoonCaption = caption;
        $("moonCaption").textContent = caption;
      }
      return;
    }
    const focusCard = $("focusCard");
    if (focusCard) focusCard.classList.remove("is-break");
    document.body.classList.remove("pomodoro-break");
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
    const translatedCaption = translateText(caption);
    if (caption !== lastMoonCaption || $("moonCaption").textContent !== translatedCaption) {
      lastMoonCaption = caption;
      $("moonCaption").textContent = translatedCaption;
    }
  }
  function preciseProgress() {
    if (mode === "pomodoro") {
      const targetMins = pomodoroPhase === "break" ? pomodoroConfig.breakMinutes : pomodoroConfig.focusMinutes;
      const totalMs = Math.max(1, targetMins * 60000);
      const remainingMs = endAt !== null ? Math.max(0, endAt - Date.now()) : remainingSeconds * 1000;
      const ratio = Math.min(1, remainingMs / totalMs);
      return pomodoroPhase === "break" ? ratio : 1 - ratio;
    }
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
    if (mode === "timer" || mode === "pomodoro") {
      remainingSeconds = Math.max(0, remainingSeconds);
      shown = remainingSeconds;
      const mins = Math.floor(shown / 60), secs = shown % 60;
      $("timerDisplay").classList.remove("is-hours");
      $("timerDisplay").classList.toggle("is-wide", mins >= 100);
      $("timerDisplay").textContent = `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
      const totalSecs = mode === "pomodoro"
        ? (pomodoroPhase === "break" ? pomodoroConfig.breakMinutes : pomodoroConfig.focusMinutes) * 60
        : selectedMinutes * 60;
      const isIdle = !sessionActive && timerInterval === null && breathingStartedAt === null && !breathingPaused && !(mode === "pomodoro" && pomodoroPhase === "break");
      const progress = isIdle
        ? 1
        : totalSecs > 0
          ? (mode === "pomodoro" && pomodoroPhase === "break" ? remainingSeconds / totalSecs : (totalSecs - remainingSeconds) / totalSecs)
          : 0;
      updateMoon(progress);
    } else {
      shown = currentElapsedSeconds();
      const hours = Math.floor(shown / 3600), mins = Math.floor((shown % 3600) / 60), secs = shown % 60;
      $("timerDisplay").classList.remove("is-wide");
      $("timerDisplay").classList.toggle("is-hours", hours > 0);
      $("timerDisplay").textContent = hours > 0 ? `${String(hours).padStart(2,"0")}:${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}` : `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
      updateMoon(!sessionActive && timerInterval === null && breathingStartedAt === null && !breathingPaused ? 1 : (shown % 3600) / 3600);
    }
    document.title = `${$("timerDisplay").textContent} · still.`;
  }
  let lastStatusText = "집중할 준비가 됐어요";
  let lastStatusFormatter = () => translateText("집중할 준비가 됐어요");
  function updateStatus(textOrFormatter) {
    const el = $("timerStatus");
    if (typeof textOrFormatter === "function") {
      lastStatusFormatter = textOrFormatter;
      if (el) el.textContent = textOrFormatter();
    } else {
      lastStatusText = textOrFormatter;
      lastStatusFormatter = () => translateText(lastStatusText);
      if (el) el.textContent = translateText(textOrFormatter);
    }
  }
  function updateMediaSession() {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.playbackState = soundOn ? "playing" : "none";
      if (soundOn && typeof MediaMetadata === "function") {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: translateText(soundNames[selectedSound]),
          artist: "still."
        });
      }
      navigator.mediaSession.setActionHandler("play", () => { if (!soundOn) startSound(); });
      navigator.mediaSession.setActionHandler("pause", () => { if (soundOn) stopSound(); });
      navigator.mediaSession.setActionHandler("stop", () => { if (soundOn) stopSound(); });
    } catch {}
  }
  function updateSoundUi() {
    const button = $("soundToggleBtn");
    if (button) {
      button.disabled = false;
      button.textContent = soundOn ? `Ⅱ ${translateText("사운드 정지")}` : `▶ ${translateText("사운드 재생")}`;
      button.style.color = soundOn ? "var(--theme-accent)" : "";
    }
    if ($("selectedSoundTitle")) $("selectedSoundTitle").textContent = translateText(soundNames[selectedSound]);
    const badge = $("soundStateBadge");
    if (badge) {
      badge.textContent = translateText(soundOn ? "재생 중" : "대기 중");
      badge.classList.toggle("is-playing", soundOn);
    }
    $("soundEqualizer")?.classList.toggle("is-playing", soundOn);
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
    updateMediaSession();
  }
  function ensureDaySubject(day, subjectId) {
    if (!state.subjectDays[day]) state.subjectDays[day] = {};
    if (!state.subjectDays[day][subjectId]) state.subjectDays[day][subjectId] = { timer: 0, stopwatch: 0 };
    return state.subjectDays[day][subjectId];
  }
  function trackElapsed() {
    if (!sessionActive || !sessionSubjectId || (mode === "pomodoro" && pomodoroPhase === "break")) return;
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
  const SUBJECT_COLORS = ["#79b7e5", "#72c6a2", "#d5aa70", "#b39be6", "#df91a7", "#8eb9b2", "#c3c77a"];
  let recordsView = "today";
  let recordsOffset = 0;
  let recordsSelectedKey = null;

  function getSubjectColor(subjectId) {
    const idx = state.subjects.findIndex(subject => subject.id === subjectId);
    if (idx >= 0) return SUBJECT_COLORS[idx % SUBJECT_COLORS.length];
    let hash = 0;
    const raw = String(subjectId || "");
    for (let i = 0; i < raw.length; i++) hash = (hash * 31 + raw.charCodeAt(i)) >>> 0;
    return SUBJECT_COLORS[hash % SUBJECT_COLORS.length];
  }
  function getSubjectLabel(subjectId) {
    const subject = state.subjects.find(value => value.id === subjectId);
    return subject ? getSubjectDisplayName(subject) : translateText("기타");
  }
  function formatCompactDuration(seconds) {
    seconds = Math.max(0, Math.floor(seconds || 0));
    if (!seconds) return "";
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hours) return `${hours}h${mins ? `${mins}m` : ""}`;
    if (mins) return `${mins}m`;
    return "<1m";
  }
  function formatCalendarTime(seconds) {
    seconds = Math.max(0, Math.floor(seconds || 0));
    if (!seconds) return "";
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h${mins > 0 ? String(mins).padStart(2, "0") : ""}`;
    if (mins > 0) return `${mins}m`;
    return "<1m";
  }
  function getWeekdayLabels() {
    if (currentLanguage === "en") return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    if (currentLanguage === "ja") return ["月", "火", "水", "木", "金", "土", "日"];
    if (currentLanguage === "zh") return ["一", "二", "三", "四", "五", "六", "日"];
    return ["월", "화", "수", "목", "금", "토", "일"];
  }
  function getRecordsPeriodInfo(view = recordsView, offset = recordsOffset) {
    const now = new Date();
    const todayBase = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (view === "today") {
      const target = new Date(todayBase);
      target.setDate(target.getDate() + offset);
      return { view, keys: [dateKey(target)], anchorDate: target, startDate: target, endDate: target };
    }
    if (view === "week") {
      const mondayOffset = (todayBase.getDay() + 6) % 7;
      const start = new Date(todayBase);
      start.setDate(start.getDate() - mondayOffset + offset * 7);
      const keys = [];
      for (let i = 0; i < 7; i++) {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        keys.push(dateKey(d));
      }
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      return { view, keys, anchorDate: start, startDate: start, endDate: end };
    }
    const monthStart = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const daysInMonth = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0).getDate();
    const keys = [];
    for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
      keys.push(dateKey(new Date(monthStart.getFullYear(), monthStart.getMonth(), dayNum)));
    }
    const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth(), daysInMonth);
    return { view, keys, anchorDate: monthStart, startDate: monthStart, endDate: monthEnd, daysInMonth };
  }
  function formatPeriodRangeLabel(info) {
    const locale = { ko: "ko-KR", en: "en-US", ja: "ja-JP", zh: "zh-CN" }[currentLanguage] || "ko-KR";
    if (info.view === "today") {
      return info.anchorDate.toLocaleDateString(locale, { month: "short", day: "numeric", weekday: "short" });
    }
    if (info.view === "week") {
      const a = `${info.startDate.getMonth() + 1}.${String(info.startDate.getDate()).padStart(2, "0")}`;
      const b = `${info.endDate.getMonth() + 1}.${String(info.endDate.getDate()).padStart(2, "0")}`;
      return `${a} – ${b}`;
    }
    return info.startDate.toLocaleDateString(locale, { year: "numeric", month: "long" });
  }
  function formatHourRange(hour) {
    const startStr = `${String(hour).padStart(2, "0")}:00`;
    const endStr = `${String(hour + 1).padStart(2, "0")}:00`;
    return `${startStr}–${endStr}`;
  }
  function formatShortDate(dateObj) {
    const locale = { ko: "ko-KR", en: "en-US", ja: "ja-JP", zh: "zh-CN" }[currentLanguage] || "ko-KR";
    return dateObj.toLocaleDateString(locale, { month: "short", day: "numeric", weekday: "short" });
  }
  function renderChartLegend(subjectTotalsMap) {
    const legend = $("timelineLegend");
    if (!legend) return;
    legend.innerHTML = "";
    const entries = Object.entries(subjectTotalsMap)
      .filter(([, sec]) => sec > 0)
      .sort((a, b) => b[1] - a[1]);
    entries.forEach(([id]) => {
      const item = document.createElement("span");
      item.className = "timeline-legend-item";
      const dot = document.createElement("i");
      dot.style.background = getSubjectColor(id);
      const name = document.createElement("span");
      name.textContent = getSubjectLabel(id);
      item.append(dot, name);
      legend.appendChild(item);
    });
  }
  function setChartReadout(text, highlighted = false) {
    const readout = $("recordsChartReadout");
    if (!readout) return;
    readout.textContent = text;
    readout.classList.toggle("is-highlighted", Boolean(highlighted));
  }
  function renderTodayHourlyChart(dayKeyStr, dayDate) {
    const body = $("recordsChartBody");
    if (!body) return;
    body.innerHTML = "";
    const dayStart = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate());
    const startMs = dayStart.getTime();
    const endMs = startMs + 86400000;
    const hourBuckets = Array.from({ length: 24 }, () => ({}));
    const periodSubjectTotals = {};
    (state.timeSegments || []).forEach(seg => {
      const overlapStart = Math.max(startMs, seg.start);
      const overlapEnd = Math.min(endMs, seg.end);
      if (overlapEnd <= overlapStart) return;
      let cursor = overlapStart;
      while (cursor < overlapEnd) {
        const hourIdx = Math.min(23, Math.floor((cursor - startMs) / 3600000));
        const hourEndMs = startMs + (hourIdx + 1) * 3600000;
        const pieceEnd = Math.min(overlapEnd, hourEndMs);
        const sec = (pieceEnd - cursor) / 1000;
        if (sec > 0) {
          hourBuckets[hourIdx][seg.subjectId] = (hourBuckets[hourIdx][seg.subjectId] || 0) + sec;
          periodSubjectTotals[seg.subjectId] = (periodSubjectTotals[seg.subjectId] || 0) + sec;
        }
        cursor = pieceEnd;
      }
    });

    const hourTotals = hourBuckets.map(bucket => Object.values(bucket).reduce((s, v) => s + v, 0));
    const hasAny = hourTotals.some(t => t > 0);
    let peakHour = -1;
    let peakSec = 0;
    hourTotals.forEach((sec, h) => {
      if (sec > peakSec) { peakSec = sec; peakHour = h; }
    });
    if (recordsSelectedKey !== null && (typeof recordsSelectedKey !== "number" || recordsSelectedKey < 0 || recordsSelectedKey > 23)) {
      recordsSelectedKey = null;
    }

    const wrap = document.createElement("div");
    wrap.className = "hourly-chart-wrap";
    const plot = document.createElement("div");
    plot.className = "hourly-chart-plot";
    plot.setAttribute("role", "img");
    plot.setAttribute("aria-label", translateText("시간대별 공부 막대 그래프"));

    const gTop = document.createElement("div");
    gTop.className = "chart-guide-line chart-guide-line--top";
    gTop.innerHTML = "<span>60m</span>";
    const gMid = document.createElement("div");
    gMid.className = "chart-guide-line chart-guide-line--mid";
    gMid.innerHTML = "<span>30m</span>";
    plot.append(gTop, gMid);

    const showHourReadout = (h) => {
      const bucket = hourBuckets[h] || {};
      const entries = Object.entries(bucket).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]);
      if (!entries.length) {
        setChartReadout(`${formatHourRange(h)} · 0${currentLanguage === "en" ? " min" : translateText("분")}`, false);
        return;
      }
      const total = hourTotals[h];
      const topLabel = getSubjectLabel(entries[0][0]);
      setChartReadout(`${formatHourRange(h)} · ${topLabel} ${formatDuration(total)}`, true);
    };

    for (let h = 0; h < 24; h++) {
      const col = document.createElement("button");
      col.type = "button";
      col.className = "hour-bar-col" + (recordsSelectedKey === h ? " is-active" : "");
      col.setAttribute("aria-label", `${formatHourRange(h)} ${formatDuration(hourTotals[h])}`);
      const track = document.createElement("div");
      track.className = "hour-bar-track";
      const entries = Object.entries(hourBuckets[h]).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]);
      const cappedTotal = Math.min(3600, hourTotals[h]);
      const scale = hourTotals[h] > 3600 ? 3600 / hourTotals[h] : 1;
      entries.forEach(([subjectId, sec]) => {
        const seg = document.createElement("div");
        seg.className = "hour-seg";
        const pct = Math.min(100, Math.max(2, (sec * scale / 3600) * 100));
        seg.style.height = `${pct}%`;
        seg.style.background = getSubjectColor(subjectId);
        track.appendChild(seg);
      });
      col.appendChild(track);
      col.addEventListener("click", () => {
        recordsSelectedKey = recordsSelectedKey === h ? null : h;
        renderStudyTimeline();
      });
      plot.appendChild(col);
    }

    const axis = document.createElement("div");
    axis.className = "chart-axis-hours";
    ["00", "06", "12", "18", "24"].forEach(label => {
      const span = document.createElement("span");
      span.textContent = label;
      axis.appendChild(span);
    });
    wrap.append(plot, axis);
    if (!hasAny) {
      const empty = document.createElement("p");
      empty.className = "chart-empty-banner";
      empty.textContent = translateText("이 날의 집중 기록이 아직 없어요.");
      wrap.appendChild(empty);
    }
    body.appendChild(wrap);
    renderChartLegend(periodSubjectTotals);
    if (recordsSelectedKey !== null) {
      showHourReadout(recordsSelectedKey);
    } else if (peakHour >= 0) {
      setChartReadout(`${formatHourRange(peakHour)} · ${formatDuration(peakSec)}`, true);
    } else {
      setChartReadout(translateText("시간별 막대를 눌러 자세히 볼 수 있어요"), false);
    }
  }
  function renderWeeklyBarChart(info) {
    const body = $("recordsChartBody");
    if (!body) return;
    body.innerHTML = "";
    const todayKey = dateKey();
    const weekdays = getWeekdayLabels();
    const dayData = info.keys.map((key, idx) => {
      const subjMap = state.subjectDays[key] || {};
      const perSubj = {};
      let total = 0;
      Object.entries(subjMap).forEach(([id, rec]) => {
        const s = (rec.timer || 0) + (rec.pomodoro || 0) + (rec.stopwatch || 0);
        if (s > 0) { perSubj[id] = s; total += s; }
      });
      if (!total && (state.dailySeconds[key] || 0) > 0) {
        total = state.dailySeconds[key];
        perSubj.other = total;
      }
      const d = new Date(info.startDate);
      d.setDate(info.startDate.getDate() + idx);
      return { key, date: d, weekday: weekdays[idx], perSubj, total };
    });
    const periodSubjectTotals = {};
    dayData.forEach(d => {
      Object.entries(d.perSubj).forEach(([id, s]) => {
        periodSubjectTotals[id] = (periodSubjectTotals[id] || 0) + s;
      });
    });
    const maxSec = Math.max(3600, ...dayData.map(d => d.total));
    const plot = document.createElement("div");
    plot.className = "weekly-chart-plot";
    const midGuide = document.createElement("div");
    midGuide.className = "chart-guide-line chart-guide-line--mid";
    midGuide.innerHTML = `<span>${formatCompactDuration(maxSec / 2)}</span>`;
    plot.appendChild(midGuide);

    let peakDay = null;
    dayData.forEach(item => {
      if (item.total > 0 && (!peakDay || item.total > peakDay.total)) peakDay = item;
      const col = document.createElement("button");
      col.type = "button";
      col.className = "week-bar-col" + (item.key === todayKey ? " is-today" : "") + (recordsSelectedKey === item.key ? " is-active" : "");
      col.setAttribute("aria-label", `${formatShortDate(item.date)} ${formatDuration(item.total)}`);
      const val = document.createElement("span");
      val.className = "week-bar-val";
      val.textContent = formatCompactDuration(item.total);
      const track = document.createElement("div");
      track.className = "week-bar-track";
      Object.entries(item.perSubj).sort((a, b) => b[1] - a[1]).forEach(([id, sec]) => {
        const seg = document.createElement("div");
        seg.className = "hour-seg";
        seg.style.height = `${Math.min(100, Math.max(3, (sec / maxSec) * 100))}%`;
        seg.style.background = getSubjectColor(id);
        track.appendChild(seg);
      });
      const label = document.createElement("span");
      label.className = "week-day-label";
      label.textContent = item.weekday;
      col.append(val, track, label);
      col.addEventListener("click", () => {
        recordsSelectedKey = recordsSelectedKey === item.key ? null : item.key;
        renderStudyTimeline();
      });
      plot.appendChild(col);
    });
    body.appendChild(plot);
    renderChartLegend(periodSubjectTotals);
    const activeItem = dayData.find(d => d.key === recordsSelectedKey);
    if (activeItem) {
      setChartReadout(`${formatShortDate(activeItem.date)} · ${formatDuration(activeItem.total)}`, activeItem.total > 0);
    } else if (peakDay) {
      setChartReadout(`${formatShortDate(peakDay.date)} · ${formatDuration(peakDay.total)}`, true);
    } else {
      setChartReadout(translateText("날짜를 눌러 집중 시간을 확인하세요"), false);
    }
  }
  function renderMonthlyHeatmap(info) {
    const body = $("recordsChartBody");
    if (!body) return;
    body.innerHTML = "";
    const todayKey = dateKey();
    const cal = document.createElement("div");
    cal.className = "month-calendar";
    getWeekdayLabels().forEach(dayLabel => {
      const head = document.createElement("span");
      head.className = "month-weekday";
      head.textContent = dayLabel;
      cal.appendChild(head);
    });
    const leadingBlanks = (info.startDate.getDay() + 6) % 7;
    for (let i = 0; i < leadingBlanks; i++) {
      const spacer = document.createElement("span");
      spacer.className = "month-cell-spacer";
      cal.appendChild(spacer);
    }
    const dayTotals = info.keys.map(k => state.dailySeconds[k] || 0);
    const maxSec = Math.max(1800, ...dayTotals);
    const periodSubjectTotals = {};
    info.keys.forEach(k => {
      Object.entries(state.subjectDays[k] || {}).forEach(([id, rec]) => {
        const s = (rec.timer || 0) + (rec.pomodoro || 0) + (rec.stopwatch || 0);
        if (s > 0) periodSubjectTotals[id] = (periodSubjectTotals[id] || 0) + s;
      });
    });

    info.keys.forEach((key, idx) => {
      const dayNum = idx + 1;
      const d = new Date(info.startDate.getFullYear(), info.startDate.getMonth(), dayNum);
      const sec = state.dailySeconds[key] || 0;
      const ratio = sec > 0 ? sec / maxSec : 0;
      const level = sec <= 0 ? 0 : ratio < 0.25 ? 1 : ratio < 0.5 ? 2 : ratio < 0.78 ? 3 : 4;
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "month-cell" + (key === todayKey ? " is-today" : "") + (recordsSelectedKey === key ? " is-active" : "") + (key > todayKey ? " is-future" : "");
      cell.dataset.level = String(level);
      const numEl = document.createElement("span");
      numEl.className = "month-day-num";
      numEl.textContent = String(dayNum);
      const timeEl = document.createElement("span");
      timeEl.className = "month-day-time";
      timeEl.textContent = sec > 0 ? formatCalendarTime(sec) : "";
      cell.append(numEl, timeEl);
      cell.setAttribute("aria-label", `${formatShortDate(d)} ${formatDuration(sec)}`);
      cell.addEventListener("click", () => {
        recordsSelectedKey = recordsSelectedKey === key ? null : key;
        renderStudyTimeline();
      });
      cal.appendChild(cell);
    });
    body.appendChild(cal);
    renderChartLegend(periodSubjectTotals);
    if (recordsSelectedKey && info.keys.includes(recordsSelectedKey)) {
      const [y, m, day] = recordsSelectedKey.split("-").map(Number);
      const d = new Date(y, m - 1, day);
      const sec = state.dailySeconds[recordsSelectedKey] || 0;
      setChartReadout(`${formatShortDate(d)} · ${formatDuration(sec)}`, sec > 0);
    } else {
      const activeDays = dayTotals.filter(s => s > 0).length;
      setChartReadout(`${activeDays} / ${info.keys.length}${currentLanguage === "en" ? " days" : currentLanguage === "ja" ? "日" : currentLanguage === "zh" ? "天" : "일"}`, activeDays > 0);
    }
  }
  function renderStudyTimeline() {
    const info = getRecordsPeriodInfo();
    if (info.view === "today") {
      if ($("recordsChartTitle")) $("recordsChartTitle").textContent = translateText("시간대별 집중");
      renderTodayHourlyChart(info.keys[0], info.anchorDate);
    } else if (info.view === "week") {
      if ($("recordsChartTitle")) $("recordsChartTitle").textContent = translateText("요일별 집중");
      renderWeeklyBarChart(info);
    } else {
      if ($("recordsChartTitle")) $("recordsChartTitle").textContent = translateText("월간 집중 캘린더");
      renderMonthlyHeatmap(info);
    }
  }
  function updateStats() {
    const today = dateKey();
    const info = getRecordsPeriodInfo();
    const totalSeconds = info.keys.reduce((sum, key) => sum + (state.dailySeconds[key] || 0), 0);
    const activeDays = info.keys.filter(key => (state.dailySeconds[key] || 0) > 0).length;
    const elapsedCalendarDays = info.view === "today"
      ? 1
      : info.keys.filter(key => key <= today).length || 1;
    let streak = 0;
    const cursor = new Date();
    if (!(state.dailySeconds[today] > 0)) cursor.setDate(cursor.getDate() - 1);
    while ((state.dailySeconds[dateKey(cursor)] || 0) > 0 && streak < 3660) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    const fmtDayCount = (n) => currentLanguage === "en" ? `${n} ${n === 1 ? "day" : "days"}` : `${n}${currentLanguage === "ja" ? "日" : currentLanguage === "zh" ? "天" : "일"}`;
    const fmtSessionCount = (n) => currentLanguage === "en" ? `${n} ${n === 1 ? "session" : "sessions"}` : `${n}${currentLanguage === "ja" ? "回" : currentLanguage === "zh" ? "次" : "회"}`;
    const dayUnit = currentLanguage === "en" ? " days" : currentLanguage === "ja" ? "日" : currentLanguage === "zh" ? "天" : "일";
    const subjectUnit = currentLanguage === "en" ? "" : currentLanguage === "ja" ? "" : currentLanguage === "zh" ? "" : "개";

    $("todayMinutes").textContent = formatDuration(totalSeconds);
    if (info.view === "today" && recordsOffset === 0) {
      $("sessionCount").textContent = fmtSessionCount(state.sessions || 0);
      $("streakCount").textContent = fmtDayCount(streak);
      if ($("recordsMetric1Label")) $("recordsMetric1Label").textContent = translateText("오늘 집중");
      if ($("recordsMetric2Label")) $("recordsMetric2Label").textContent = translateText("완료 세션");
      if ($("recordsMetric3Label")) $("recordsMetric3Label").textContent = translateText("연속 기록");
    } else if (info.view === "today") {
      const subjectCount = Object.keys(state.subjectDays[info.keys[0]] || {}).length;
      $("sessionCount").textContent = `${subjectCount}${subjectUnit}`;
      $("streakCount").textContent = fmtDayCount(streak);
      if ($("recordsMetric1Label")) $("recordsMetric1Label").textContent = translateText("선택일 집중");
      if ($("recordsMetric2Label")) $("recordsMetric2Label").textContent = translateText("집중 과목");
      if ($("recordsMetric3Label")) $("recordsMetric3Label").textContent = translateText("연속 기록");
    } else {
      $("sessionCount").textContent = formatDuration(Math.round(totalSeconds / elapsedCalendarDays));
      $("streakCount").textContent = `${activeDays} / ${info.keys.length}${dayUnit}`;
      if ($("recordsMetric1Label")) $("recordsMetric1Label").textContent = translateText(info.view === "week" ? "주간 집중" : "월간 집중");
      if ($("recordsMetric2Label")) $("recordsMetric2Label").textContent = translateText("일 평균");
      if ($("recordsMetric3Label")) $("recordsMetric3Label").textContent = translateText("집중 일수");
    }

    $("todayLabel").textContent = formatPeriodRangeLabel(info);
    if ($("recordsNextBtn")) $("recordsNextBtn").disabled = recordsOffset >= 0;
    document.querySelectorAll("[data-records-view]").forEach(btn => {
      const active = btn.dataset.recordsView === recordsView;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    if ($("recordsHeadingTitle")) $("recordsHeadingTitle").textContent = translateText("학습 리포트");
    if ($("recordsSubjectTitle")) $("recordsSubjectTitle").textContent = translateText("과목별 비중");
    if ($("recordsSubjectMeta")) $("recordsSubjectMeta").textContent = formatDuration(totalSeconds);
    renderSubjectRecords(info.keys);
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
        syncDurationForSelectedSubject();
        renderSubjectSelect();
        if (sessionActive) updateStatus(() => formatStudyingStatus(subject.id));
      });
      choices.appendChild(button);
    });
    if (!state.subjects.some(subject => subject.id === selectedSubjectId)) selectedSubjectId = state.subjects[0]?.id || "other";
    select.value = selectedSubjectId;
    select.disabled = false;
    $("addSubjectBtn").disabled = false;
    requestAnimationFrame(() => syncChipRowFade(choices));
    if (typeof window.stillUpdateFocusFit === "function") requestAnimationFrame(window.stillUpdateFocusFit);
  }
  function renderSubjectRecords(keys = getRecordsPeriodInfo().keys) {
    const wrap = $("subjectRecords");
    if (!wrap) return;
    const totals = {};
    keys.forEach(day => {
      const dayMap = state.subjectDays[day] || {};
      Object.entries(dayMap).forEach(([subjectId, rec]) => {
        if (!totals[subjectId]) totals[subjectId] = { timer: 0, pomodoro: 0, stopwatch: 0 };
        totals[subjectId].timer += rec.timer || 0;
        totals[subjectId].pomodoro += rec.pomodoro || 0;
        totals[subjectId].stopwatch += rec.stopwatch || 0;
      });
    });
    const rows = Object.entries(totals).map(([subjectId, record]) => {
      const total = record.timer + record.pomodoro + record.stopwatch;
      return { subjectId, record, total };
    }).filter(row => row.total > 0).sort((a, b) => b.total - a.total);
    wrap.innerHTML = "";
    if (!rows.length) {
      const p = document.createElement("p");
      p.className = "empty-record muted";
      p.textContent = translateText("이 기간에는 기록이 없어요. 첫 집중을 시작해 보세요.");
      wrap.appendChild(p);
      return;
    }
    const grandTotal = rows.reduce((sum, r) => sum + r.total, 0) || 1;
    rows.forEach(({ subjectId, record, total }) => {
      const color = getSubjectColor(subjectId);
      const pct = Math.max(1, Math.round((total / grandTotal) * 100));
      const row = document.createElement("div");
      row.className = "subject-record-row";

      const head = document.createElement("div");
      head.className = "subject-record-head";
      const title = document.createElement("div");
      title.className = "subject-record-title";
      const dot = document.createElement("span");
      dot.className = "subject-color-dot";
      dot.style.background = color;
      const name = document.createElement("strong");
      name.textContent = getSubjectLabel(subjectId);
      title.append(dot, name);

      const values = document.createElement("div");
      values.className = "subject-record-values";
      const pctEl = document.createElement("span");
      pctEl.className = "subject-share-pct";
      pctEl.textContent = `${pct}%`;
      const amount = document.createElement("strong");
      amount.className = "subject-record-time";
      amount.textContent = formatDuration(total);
      values.append(pctEl, amount);
      head.append(title, values);

      const barTrack = document.createElement("div");
      barTrack.className = "subject-share-track";
      const barFill = document.createElement("div");
      barFill.className = "subject-share-fill";
      barFill.style.width = `${Math.max(4, (total / grandTotal) * 100)}%`;
      barFill.style.background = color;
      barTrack.appendChild(barFill);

      const modeParts = [];
      if (record.timer > 0) modeParts.push(`${translateText("타이머")} ${formatDuration(record.timer)}`);
      if (record.pomodoro > 0) modeParts.push(`${translateText("포모도로")} ${formatDuration(record.pomodoro)}`);
      if (record.stopwatch > 0) modeParts.push(`${translateText("스톱워치")} ${formatDuration(record.stopwatch)}`);
      const meta = document.createElement("span");
      meta.className = "subject-record-meta";
      meta.textContent = modeParts.join(" · ");

      row.append(head, barTrack, meta);
      wrap.appendChild(row);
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
    $("startText").textContent = translateText(
      mode === "stopwatch"
        ? "스톱워치 시작"
        : mode === "pomodoro"
          ? (pomodoroPhase === "break" ? "휴식 이어서" : "포모도로 시작")
          : "집중 시작"
    );
    $("startIcon").textContent = "▶";
    cancelImmersion();
  }
  function stopClockOnly() {
    if (timerInterval !== null) clearInterval(timerInterval);
    timerInterval = null;
    stopProgressAnimation();
    cancelImmersion();
    endAt = null;
    stopwatchStartedAt = null;
    $("startText").textContent = translateText(
      mode === "stopwatch"
        ? "스톱워치 시작"
        : mode === "pomodoro"
          ? (pomodoroPhase === "break" ? "휴식 이어서" : "포모도로 시작")
          : "집중 시작"
    );
    $("startIcon").textContent = "▶";
    $("subjectSelect").disabled = false;
    syncBackgroundNotifications(false);
    saveActiveSessionSnapshot();
  }
  function resetTimer() {
    if (breathingStartedAt !== null || breathingPaused) stopBreathing();
    if (timerInterval !== null) { tick(); stopClockOnly(); }
    cancelImmersion();
    sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0; $("subjectSelect").disabled = false;
    if (mode === "pomodoro") {
      pomodoroPhase = "focus";
      pomodoroRound = 1;
      pomodoroSoundPausedForBreak = false;
      selectedMinutes = pomodoroConfig.focusMinutes;
      remainingSeconds = selectedMinutes * 60;
      syncPomodoroPhaseUi();
    } else if (mode === "timer") {
      remainingSeconds = selectedMinutes * 60;
    } else {
      stopwatchBaseSeconds = 0;
      stopwatchLaps = [];
      renderStopwatchLaps();
    }
    clearActiveSessionSnapshot();
    syncBackgroundNotifications(false);
    lastMoonCaption = "";
    updateTimerDisplay(); updateStopwatchLapUi(); updateStatus("시간을 초기화했어요");
  }
  let timerAlarmActive = false;
  let timerAlarmLoopTimeout = null;
  let timerAlarmNodes = [];
  let timerAlarmBusNodes = [];
  let timerAlarmMasterGain = null;
  let timerAlarmControl = null;

  function createSpaceReverbBuffer(ctx, duration = 2.8) {
    const sampleRate = ctx.sampleRate || 44100;
    const length = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = ctx.createBuffer(2, length, sampleRate);
    let seed = 0x51a7c0de;
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return (seed / 0xffffffff) * 2 - 1;
    };
    const riseSamples = Math.floor(sampleRate * 0.025);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const progress = i / length;
        const env = (i < riseSamples ? i / riseSamples : 1) * Math.pow(1 - progress, 2.45);
        lp = lp * 0.72 + nextRand() * 0.28;
        data[i] = lp * env * 0.65;
      }
    }
    return buffer;
  }

  function stopTimerAlarm() {
    timerAlarmActive = false;
    if (timerAlarmLoopTimeout !== null) clearTimeout(timerAlarmLoopTimeout);
    timerAlarmLoopTimeout = null;
    const now = audioCtx ? audioCtx.currentTime : 0;
    if (timerAlarmMasterGain && audioCtx) {
      try {
        timerAlarmMasterGain.gain.cancelScheduledValues(now);
        timerAlarmMasterGain.gain.setTargetAtTime(0.0001, now, 0.04);
      } catch (_) {}
    }
    const nodesToStop = timerAlarmNodes;
    const busToDisconnect = timerAlarmBusNodes;
    timerAlarmNodes = [];
    timerAlarmBusNodes = [];
    timerAlarmMasterGain = null;
    nodesToStop.forEach(({ osc, gain }) => {
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0.0001, now, 0.03);
        osc.stop(now + 0.16);
      } catch (_) {}
    });
    if (busToDisconnect.length) {
      setTimeout(() => {
        busToDisconnect.forEach(node => { try { node.disconnect(); } catch (_) {} });
      }, 220);
    }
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
    // Cinematic lunar/space instrumental theme (F#m9 -> C#m7 -> Amaj9 -> Emaj7/G#)
    // Warm analog pad swell + deep sub-bass + echoing celestial piano/harp arpeggio.
    try {
      stopTimerAlarm();
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      const ctx = audioCtx;
      timerAlarmActive = true;
      showTimerAlarmControl();

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 0.25);

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, ctx.currentTime);
      compressor.knee.setValueAtTime(14, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);

      const dryGain = ctx.createGain();
      dryGain.gain.setValueAtTime(0.54, ctx.currentTime);

      const wetFilter = ctx.createBiquadFilter();
      wetFilter.type = "lowpass";
      wetFilter.frequency.setValueAtTime(2200, ctx.currentTime);

      const convolver = ctx.createConvolver();
      convolver.buffer = createSpaceReverbBuffer(ctx, 2.8);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.52, ctx.currentTime);

      dryGain.connect(master);
      wetFilter.connect(convolver);
      convolver.connect(wetGain);
      wetGain.connect(master);
      master.connect(compressor);
      compressor.connect(ctx.destination);

      timerAlarmMasterGain = master;
      timerAlarmBusNodes = [master, compressor, dryGain, wetFilter, convolver, wetGain];

      const scheduleVoice = ({ type, freq, detune = 0, start, duration, peak, attack = 0.02, pan = 0, filterCutoff = null }) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        if (detune) osc.detune.setValueAtTime(detune, start);

        env.gain.setValueAtTime(0.0001, start);
        env.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + attack);
        env.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        let tailNode = osc;
        if (filterCutoff) {
          const lp = ctx.createBiquadFilter();
          lp.type = "lowpass";
          lp.frequency.setValueAtTime(filterCutoff * 0.45, start);
          lp.frequency.exponentialRampToValueAtTime(filterCutoff, start + duration * 0.45);
          lp.frequency.exponentialRampToValueAtTime(filterCutoff * 0.55, start + duration);
          tailNode.connect(lp);
          tailNode = lp;
        }
        tailNode.connect(env);

        let panNode = env;
        if (pan && typeof ctx.createStereoPanner === "function") {
          const panner = ctx.createStereoPanner();
          panner.pan.setValueAtTime(pan, start);
          env.connect(panner);
          panNode = panner;
        }
        panNode.connect(dryGain);
        panNode.connect(wetFilter);

        osc.start(start);
        osc.stop(start + duration + 0.05);
        const entry = { osc, gain: env };
        timerAlarmNodes.push(entry);
        osc.onended = () => {
          timerAlarmNodes = timerAlarmNodes.filter(item => item !== entry);
          try { osc.disconnect(); env.disconnect(); } catch (_) {}
        };
      };

      const beat = 0.72;
      const phrase = [
        { bass: 55.00, pad: [110.00, 164.81, 246.94, 369.99], arp: [493.88, 659.25, 739.99, 987.77], chime: 1318.51 },
        { bass: 69.30, pad: [138.59, 207.65, 311.13, 329.63], arp: [554.37, 659.25, 830.61, 659.25], chime: 1244.51 },
        { bass: 46.25, pad: [92.50, 138.59, 220.00, 329.63], arp: [440.00, 554.37, 739.99, 880.00], chime: 1108.73 },
        { bass: 51.91, pad: [103.83, 164.81, 246.94, 311.13], arp: [493.88, 622.25, 830.61, 659.25], chime: 987.77 }
      ];
      const barDur = beat * 4;
      const loopDur = barDur * phrase.length;

      const ring = () => {
        if (!timerAlarmActive) return;
        const now = ctx.currentTime + 0.04;
        phrase.forEach((bar, barIdx) => {
          const barStart = now + barIdx * barDur;
          // Deep lunar sub-bass swell
          scheduleVoice({ type: "sine", freq: bar.bass, start: barStart, duration: barDur + 0.35, peak: 0.14, attack: 0.65 });
          scheduleVoice({ type: "triangle", freq: bar.bass * 2, start: barStart, duration: barDur + 0.35, peak: 0.06, attack: 0.7, filterCutoff: 380 });

          // Warm cinematic cosmic strings pad
          bar.pad.forEach((freq, idx) => {
            const det = idx % 2 === 0 ? -4 : 4;
            const pan = (idx - 1.5) * 0.16;
            scheduleVoice({ type: "triangle", freq, detune: det, start: barStart, duration: barDur + 0.45, peak: 0.055, attack: 0.75, pan, filterCutoff: 950 });
            scheduleVoice({ type: "sine", freq, detune: -det, start: barStart, duration: barDur + 0.45, peak: 0.045, attack: 0.8, pan: -pan });
          });

          // Starlight chime at each chord change
          scheduleVoice({ type: "sine", freq: bar.chime, start: barStart + 0.05, duration: 2.6, peak: 0.032, attack: 0.03, pan: barIdx % 2 === 0 ? -0.32 : 0.32 });

          // Felt-piano / celestial harp arpeggio notes
          bar.arp.forEach((freq, stepIdx) => {
            const noteStart = barStart + stepIdx * beat;
            const pan = -0.22 + stepIdx * 0.15;
            scheduleVoice({ type: "sine", freq, start: noteStart, duration: 2.1, peak: 0.105, attack: 0.018, pan });
            scheduleVoice({ type: "triangle", freq: freq * 2, start: noteStart, duration: 1.15, peak: 0.018, attack: 0.012, pan, filterCutoff: 2400 });
          });
        });

        timerAlarmLoopTimeout = setTimeout(ring, loopDur * 1000);
      };

      if (ctx.state === "suspended") ctx.resume().then(ring).catch(() => {});
      else ring();
    } catch (err) { console.warn("타이머 알람을 재생하지 못했어요.", err); }
  }
  function playPomodoroChime(kind = "break") {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      const ctx = audioCtx;
      const playNotes = () => {
        const now = ctx.currentTime + 0.03;
        const freqs = kind === "break" ? [659.25, 554.37, 440.00] : [440.00, 554.37, 659.25];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const start = now + idx * 0.16;
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.exponentialRampToValueAtTime(0.14, start + 0.025);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 1.45);
          osc.onended = () => {
            try { osc.disconnect(); gain.disconnect(); } catch (_) {}
          };
        });
      };
      if (ctx.state === "suspended") ctx.resume().then(playNotes).catch(() => {});
      else playNotes();
    } catch {}
  }

  function syncPomodoroPhaseUi() {
    const isBreak = mode === "pomodoro" && pomodoroPhase === "break";
    const row = $("pomodoroRow");
    const addBtn = $("addPomodoroPresetBtn");
    const customForm = $("pomodoroCustomForm");
    const skipBtn = $("skipBreakBtn");
    if (row) row.hidden = isBreak;
    if (addBtn) addBtn.hidden = isBreak;
    if (customForm && isBreak) customForm.hidden = true;
    if (skipBtn) {
      skipBtn.hidden = !isBreak;
      skipBtn.disabled = !isBreak;
    }
    const focusCard = $("focusCard");
    if (focusCard) focusCard.classList.toggle("is-break", isBreak);
    document.body.classList.toggle("pomodoro-break", isBreak);
  }

  function advancePomodoroToNextFocus(natural = true) {
    if (mode !== "pomodoro") return;
    stopClockOnly();
    playPomodoroChime("focus");
    pomodoroRound += 1;
    pomodoroPhase = "focus";
    selectedMinutes = pomodoroConfig.focusMinutes;
    remainingSeconds = selectedMinutes * 60;
    syncPomodoroPhaseUi();
    lastMoonCaption = "";
    sessionActive = true;
    sessionSubjectId = selectedSubjectId;
    lastTrackedElapsed = 0;
    sessionLedger = [];
    endAt = Date.now() + remainingSeconds * 1000;
    $("startText").textContent = translateText("일시정지");
    $("startIcon").textContent = "Ⅱ";
    $("subjectSelect").disabled = false;
    updateStatus(() => formatStudyingStatus(sessionSubjectId));
    timerInterval = setInterval(tick, 250);
    startProgressAnimation();
    scheduleImmersion(true);
    if (!soundOn && (pomodoroSoundPausedForBreak || soundPrefs.autoPlayWithTimer)) startSound();
    pomodoroSoundPausedForBreak = false;
    saveActiveSessionSnapshot();
    syncBackgroundNotifications(false);
    updateTimerDisplay();
    showToast(natural ? translateText("휴식 완료! 다음 집중을 시작해요.") : formatPomodoroFocusStartToast(pomodoroRound, pomodoroConfig.rounds));
  }

  function completeSession(announce = true) {
    if (mode === "pomodoro") {
      if (pomodoroPhase === "focus") {
        trackElapsed();
        if (sessionActive && currentElapsedSeconds() >= 0) state.sessions = (state.sessions || 0) + 1;
        saveState(); updateStats();
        sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0; sessionLedger = [];
        const cycleDone = pomodoroConfig.rounds > 0 && pomodoroRound >= pomodoroConfig.rounds;
        if (cycleDone) {
          stopClockOnly(); stopSound();
          clearActiveSessionSnapshot();
          pomodoroSoundPausedForBreak = false;
          playTimerAlarm();
          notifyWebIfHidden(false);
          pomodoroRound = 1;
          pomodoroPhase = "focus";
          selectedMinutes = pomodoroConfig.focusMinutes;
          remainingSeconds = selectedMinutes * 60;
          syncPomodoroPhaseUi();
          lastMoonCaption = "";
          updateTimerDisplay();
          updateStatus("세션 완료! 잘했어요 🎉");
          if (announce) showToast(formatPomodoroCompleteToast(pomodoroConfig.rounds));
          return;
        }
        stopClockOnly();
        if (soundOn) {
          pomodoroSoundPausedForBreak = true;
          stopSound();
        }
        playPomodoroChime("break");
        notifyWebIfHidden(false);
        pomodoroPhase = "break";
        selectedMinutes = pomodoroConfig.breakMinutes;
        remainingSeconds = selectedMinutes * 60;
        endAt = Date.now() + remainingSeconds * 1000;
        $("startText").textContent = translateText("일시정지");
        $("startIcon").textContent = "Ⅱ";
        $("subjectSelect").disabled = false;
        syncPomodoroPhaseUi();
        lastMoonCaption = "";
        updateStatus("잠시 숨을 돌리는 휴식 시간이에요");
        timerInterval = setInterval(tick, 250);
        startProgressAnimation();
        scheduleImmersion(true);
        saveActiveSessionSnapshot();
        syncBackgroundNotifications(false);
        updateTimerDisplay();
        if (announce) showToast(translateText("집중 라운드 완료! 휴식을 시작해요."));
        return;
      }
      notifyWebIfHidden(true);
      advancePomodoroToNextFocus(true);
      return;
    }
    const timerNaturallyFinished = mode === "timer" && remainingSeconds <= 0;
    trackElapsed();
    stopClockOnly(); stopSound();
    clearActiveSessionSnapshot();
    if (timerNaturallyFinished) {
      playTimerAlarm();
      notifyWebIfHidden(false);
    }
    if (sessionActive && currentElapsedSeconds() >= 0) state.sessions = (state.sessions || 0) + 1;
    saveState(); updateStats();
    sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0; $("subjectSelect").disabled = false;
    if (mode === "timer") remainingSeconds = 0;
    else stopwatchBaseSeconds = 0;
    clearActiveSessionSnapshot();
    lastMoonCaption = "";
    updateTimerDisplay(); updateStatus("세션 완료! 잘했어요 🎉");
    if (announce) showToast(translateText("공부 시간을 과목 기록에 저장했어요."));
  }
  function tick() {
    if (endAt !== null && (mode === "timer" || mode === "pomodoro")) remainingSeconds = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    trackElapsed();
    saveActiveSessionSnapshot();
    updateTimerDisplay();
    if ((mode === "timer" || mode === "pomodoro") && endAt !== null && remainingSeconds <= 0) completeSession(true);
  }
  function startActualTimer() {
    stopTimerAlarm();
    stopBreathing();
    lastMoonCaption = "";
    if (mode === "pomodoro" && pomodoroPhase === "break") {
      sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0;
      selectedMinutes = pomodoroConfig.breakMinutes;
      if (remainingSeconds <= 0) remainingSeconds = selectedMinutes * 60;
      endAt = Date.now() + remainingSeconds * 1000;
      $("startText").textContent = translateText("일시정지"); $("startIcon").textContent = "Ⅱ";
      $("subjectSelect").disabled = false;
      syncPomodoroPhaseUi();
      updateStatus("잠시 숨을 돌리는 휴식 시간이에요");
      timerInterval = setInterval(tick, 250);
      startProgressAnimation();
      scheduleImmersion(true);
      saveActiveSessionSnapshot();
      syncBackgroundNotifications(false);
      tick();
      return;
    }
    if (!sessionActive) { sessionActive = true; sessionSubjectId = selectedSubjectId; lastTrackedElapsed = currentElapsedSeconds(); sessionLedger = []; }
    else lastTrackedElapsed = currentElapsedSeconds();
    if (mode === "pomodoro") {
      selectedMinutes = pomodoroConfig.focusMinutes;
      if (remainingSeconds <= 0) remainingSeconds = selectedMinutes * 60;
      endAt = Date.now() + remainingSeconds * 1000;
      syncPomodoroPhaseUi();
    } else if (mode === "timer") {
      if (remainingSeconds <= 0) remainingSeconds = selectedMinutes * 60;
      endAt = Date.now() + remainingSeconds * 1000;
    } else stopwatchStartedAt = Date.now();
    $("startText").textContent = translateText("일시정지"); $("startIcon").textContent = "Ⅱ";
    $("subjectSelect").disabled = false;
    updateStatus(() => formatStudyingStatus(sessionSubjectId));
    timerInterval = setInterval(tick, 250);
    if (mode === "stopwatch") updateStopwatchLapUi();
    startProgressAnimation();
    scheduleImmersion(true);
    if (!soundOn && (pomodoroSoundPausedForBreak || soundPrefs.autoPlayWithTimer)) startSound();
    if (mode === "pomodoro") pomodoroSoundPausedForBreak = false;
    saveActiveSessionSnapshot();
    syncBackgroundNotifications(false);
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
    const canBreathe = mode === "timer" || (mode === "pomodoro" && pomodoroPhase === "focus");
    if (!canBreathe || timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) return;
    if (mode === "timer" && selectedMinutes <= 0) { showToast(translateText("먼저 시간 추가 버튼으로 집중 시간을 선택해 주세요.")); return; }
    lastMoonCaption = "";
    breathingElapsedMs = 0;
    breathingPaused = false;
    breathingStartedAt = Date.now();
    $("moonStage").classList.add("breathing-active");
    $("breathMessage").hidden = false;
    $("timerDisplay").classList.remove("is-wide", "is-hours");
    $("timerDisplay").classList.add("breathing-countdown");
    $("startText").textContent = translateText("심호흡 건너뛰기");
    $("startIcon").textContent = "↠";
    updateBreathing();
    renderBreathingMoonAt(0);
    startBreathingAnimation();
    breathingInterval = setInterval(updateBreathing, 100);
    scheduleImmersion(true);
    updateStatus("편안한 속도로 호흡해 보세요.");
  }
  function startTimer() {
    if (breathingStartedAt !== null || breathingPaused) { finishBreathingEarly(); return; }
    if (timerInterval !== null) {
      tick();
      if (mode === "stopwatch") stopwatchBaseSeconds = currentElapsedSeconds();
      stopClockOnly(); updateTimerDisplay(); if (mode === "stopwatch") updateStopwatchLapUi(); updateStatus("일시정지했어요");
      return;
    }
    if (mode === "timer" && selectedMinutes <= 0) { showToast(translateText("먼저 시간 추가 버튼으로 집중 시간을 선택해 주세요.")); return; }
    startActualTimer();
  }
  function finishSession() {
    if (timerInterval !== null) tick();
    if (mode === "pomodoro" && !sessionActive && (pomodoroPhase === "break" || timerInterval !== null || pomodoroRound > 1)) {
      stopClockOnly(); stopSound();
      pomodoroSoundPausedForBreak = false;
      pomodoroPhase = "focus";
      pomodoroRound = 1;
      selectedMinutes = pomodoroConfig.focusMinutes;
      remainingSeconds = selectedMinutes * 60;
      syncPomodoroPhaseUi();
      clearActiveSessionSnapshot();
      syncBackgroundNotifications(false);
      lastMoonCaption = "";
      updateTimerDisplay(); updateStatus("휴식을 멈추고 준비 상태로 돌아왔어요");
      return;
    }
    if (!sessionActive) return;
    const elapsed = currentElapsedSeconds();
    if (elapsed <= 30) {
      rollbackTrackedSession();
      stopClockOnly(); stopSound(); sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0;
      pomodoroSoundPausedForBreak = false;
      if (mode === "pomodoro") {
        pomodoroPhase = "focus";
        pomodoroRound = 1;
        selectedMinutes = pomodoroConfig.focusMinutes;
        remainingSeconds = selectedMinutes * 60;
        syncPomodoroPhaseUi();
      } else if (mode === "timer") {
        remainingSeconds = selectedMinutes * 60;
      } else {
        stopwatchBaseSeconds = 0; stopwatchLaps = []; renderStopwatchLaps();
      }
      clearActiveSessionSnapshot();
      syncBackgroundNotifications(false);
      lastMoonCaption = "";
      updateTimerDisplay(); updateStopwatchLapUi(); updateStatus("세션을 종료했어요");
      showToast(translateText("30초 이하의 기록은 저장하지 않았어요.")); return;
    }
    trackElapsed(); stopClockOnly(); stopSound();
    state.sessions = (state.sessions || 0) + 1; saveState(); updateStats();
    sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0; sessionLedger = [];
    pomodoroSoundPausedForBreak = false;
    if (mode === "pomodoro") {
      pomodoroPhase = "focus";
      pomodoroRound = 1;
      selectedMinutes = pomodoroConfig.focusMinutes;
      remainingSeconds = selectedMinutes * 60;
      syncPomodoroPhaseUi();
    } else if (mode === "timer") {
      remainingSeconds = selectedMinutes * 60;
    } else {
      stopwatchBaseSeconds = 0; stopwatchLaps = []; renderStopwatchLaps();
    }
    clearActiveSessionSnapshot();
    syncBackgroundNotifications(false);
    lastMoonCaption = "";
    updateTimerDisplay(); updateStopwatchLapUi(); updateStatus("세션을 기록했어요");
    showToast(translateText("공부 시간을 저장했어요. 잘했어요!"));
  }
  function syncModeDurationVisibility() {
    const wrap = $("durationControlsWrap");
    const isTimer = mode === "timer";
    const isPomodoro = mode === "pomodoro";
    const isStopwatch = mode === "stopwatch";
    if (wrap) {
      wrap.classList.toggle("is-stopwatch-hidden", !isTimer);
      wrap.setAttribute("aria-hidden", String(!isTimer));
      wrap.querySelectorAll("button, input, select").forEach(el => { el.disabled = !isTimer; });
      if (isTimer && typeof syncDurationInputControlMode === "function") syncDurationInputControlMode();
      if (!isTimer && $("customDurationForm")) $("customDurationForm").hidden = true;
    }
    const pomoWrap = $("pomodoroWrap");
    if (pomoWrap) {
      pomoWrap.classList.toggle("is-hidden", !isPomodoro);
      pomoWrap.setAttribute("aria-hidden", String(!isPomodoro));
      pomoWrap.querySelectorAll("button, input").forEach(el => { el.disabled = !isPomodoro; });
      if (!isPomodoro && $("pomodoroCustomForm")) $("pomodoroCustomForm").hidden = true;
      if (isPomodoro && typeof syncPomodoroPhaseUi === "function") syncPomodoroPhaseUi();
      if (isPomodoro && typeof renderPomodoroPresets === "function") renderPomodoroPresets();
    }
    const lapWrap = $("stopwatchLapWrap");
    if (lapWrap) {
      lapWrap.classList.toggle("is-hidden", !isStopwatch);
      lapWrap.setAttribute("aria-hidden", String(!isStopwatch));
      if (!isStopwatch) {
        const lapBtn = $("stopwatchLapBtn");
        if (lapBtn) lapBtn.disabled = true;
      } else {
        renderStopwatchLaps();
      }
    }
    syncAllChipRowFades();
  }
  function setMode(nextMode) {
    if (breathingStartedAt !== null || breathingPaused) { showToast(translateText("심호흡을 마치거나 건너뛴 뒤 모드를 바꿔 주세요.")); return; }
    if (timerInterval !== null) { showToast(translateText("모드를 바꾸려면 먼저 일시정지해 주세요.")); return; }
    if (nextMode === mode) return;
    saveCurrentModeState();
    mode = nextMode;
    restoreModeState(mode);
    $("timerModeBtn")?.classList.toggle("active", mode === "timer");
    $("pomodoroModeBtn")?.classList.toggle("active", mode === "pomodoro");
    $("stopwatchModeBtn")?.classList.toggle("active", mode === "stopwatch");
    $("timerModeBtn")?.setAttribute("aria-pressed", String(mode === "timer"));
    $("pomodoroModeBtn")?.setAttribute("aria-pressed", String(mode === "pomodoro"));
    $("stopwatchModeBtn")?.setAttribute("aria-pressed", String(mode === "stopwatch"));
    syncModeDurationVisibility();
    if ($("sessionLabel")) $("sessionLabel").textContent = translateText(mode === "stopwatch" ? "스톱워치" : mode === "pomodoro" ? "포모도로" : "집중 세션");
    $("startText").textContent = translateText(
      mode === "stopwatch"
        ? "스톱워치 시작"
        : mode === "pomodoro"
          ? (pomodoroPhase === "break" ? "휴식 이어서" : "포모도로 시작")
          : "집중 시작"
    );
    $("resetBtn").setAttribute("aria-label", translateText(mode === "stopwatch" ? "스톱워치 초기화" : "타이머 초기화"));
    if (mode === "stopwatch") {
      lastMoonCaption = "";
      updateTimerDisplay();
      updateStatus(sessionActive ? "일시정지했어요" : "스톱워치 준비 완료");
    } else if (mode === "pomodoro") {
      lastMoonCaption = "";
      updateTimerDisplay();
      updateStatus(pomodoroPhase === "break" ? "잠시 숨을 돌리는 휴식 시간이에요" : sessionActive ? "일시정지했어요" : "포모도로 준비 완료");
    } else if (sessionActive) {
      lastMoonCaption = "";
      updateTimerDisplay();
      updateStatus("일시정지했어요");
    } else {
      lastMoonCaption = "";
      updateTimerDisplay();
      updateStatus("집중할 준비가 됐어요");
    }
  }
  function makeNoiseBuffer(ctx, seconds = 15.7, color = "white") {
    const sr = ctx.sampleRate;
    const length = Math.floor(sr * seconds);
    const warmup = Math.floor(sr * 0.5);
    const crossLen = Math.min(Math.floor(sr * 1.2), Math.floor(length / 4));
    const total = warmup + length + crossLen;
    const buffer = ctx.createBuffer(2, length, sr);
    if (color === "droplets") {
      for (let ch = 0; ch < 2; ch++) {
        const out = buffer.getChannelData(ch);
        const dropCount = Math.floor(seconds * 26);
        for (let d = 0; d < dropCount; d++) {
          const startSample = Math.floor(Math.random() * length);
          const amp = 0.04 + Math.random() * 0.13;
          const freq = 1100 + Math.random() * 2500;
          const decaySamples = Math.floor(sr * (0.009 + Math.random() * 0.015));
          const twoPiF = (2 * Math.PI * freq) / sr;
          for (let n = 0; n < decaySamples; n++) {
            const idx = (startSample + n) % length;
            const env = Math.exp((-4.5 * n) / decaySamples) * Math.sin((Math.PI * Math.min(n, 24)) / 48);
            out[idx] += amp * env * Math.sin(twoPiF * n);
          }
        }
        // Blend subtle fine mist underneath so droplets feel airy and continuous.
        let pink0 = 0, pink1 = 0, pink2 = 0;
        for (let i = 0; i < length; i++) {
          const w = Math.random() * 2 - 1;
          pink0 = 0.99765 * pink0 + w * 0.0990460;
          pink1 = 0.96300 * pink1 + w * 0.2965164;
          pink2 = 0.57000 * pink2 + w * 1.0526913;
          out[i] = Math.max(-0.95, Math.min(0.95, out[i] + (pink0 + pink1 + pink2 + w * 0.1848) * 0.028));
        }
      }
      return buffer;
    }
    for (let ch = 0; ch < 2; ch++) {
      const stream = new Float32Array(total);
      let brown = 0, pink0 = 0, pink1 = 0, pink2 = 0;
      for (let i = 0; i < total; i++) {
        const w = Math.random() * 2 - 1;
        brown = (brown + 0.018 * w) / 1.018;
        pink0 = 0.99765 * pink0 + w * 0.0990460;
        pink1 = 0.96300 * pink1 + w * 0.2965164;
        pink2 = 0.57000 * pink2 + w * 1.0526913;
        const pink = (pink0 + pink1 + pink2 + w * 0.1848) * 0.11;
        stream[i] = color === "brown" ? brown * 3.2 : color === "pink" ? pink : w * 0.62 + pink * 0.38;
      }
      const out = buffer.getChannelData(ch);
      for (let i = 0; i < length; i++) out[i] = stream[warmup + i];
      // Equal-power tail-to-head foldback eliminates any DC/step click at the loop boundary.
      for (let i = 0; i < crossLen; i++) {
        const t = i / (crossLen - 1);
        const fadeIn = Math.sin(t * Math.PI * 0.5);
        const fadeOut = Math.cos(t * Math.PI * 0.5);
        out[i] = stream[warmup + i] * fadeIn + stream[warmup + length + i] * fadeOut;
      }
    }
    return buffer;
  }
  function makeLayer(ctx, color, filterType, frequency, q = 0.7, level = 1, loopSeconds = 15.7, extraHighCut = 0, peakHz = 0, peakDb = 0) {
    const source = ctx.createBufferSource();
    source.buffer = makeNoiseBuffer(ctx, loopSeconds, color); source.loop = true;
    const filter = ctx.createBiquadFilter(); filter.type = filterType; filter.frequency.value = frequency; filter.Q.value = q;
    let tail = filter;
    if (peakHz > 0 && peakDb !== 0) {
      const peak = ctx.createBiquadFilter();
      peak.type = "peaking"; peak.frequency.value = peakHz; peak.Q.value = 1.3; peak.gain.value = peakDb;
      tail.connect(peak);
      tail = peak;
    }
    if (extraHighCut > 0) {
      const softCut = ctx.createBiquadFilter();
      softCut.type = "lowpass"; softCut.frequency.value = extraHighCut; softCut.Q.value = 0.5;
      tail.connect(softCut);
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
      // Seamless boundary-folded coprime buffers + sculpted stereo layers per atmosphere.
      const rainBed = add("pink", "lowpass", 1750, 0.5, 0.62, 17.3, 0, 280, 2.5);
      const rainShower = add("pink", "bandpass", 900, 0.45, 0.28, 13.9);
      const rainDrops = add("droplets", "lowpass", 4200, 0.5, 0.34, 19.7);
      const rainLow = add("brown", "lowpass", 320, 0.5, 0.28, 23.1);

      const planeLow = add("brown", "lowpass", 155, 0.6, 0.90, 19.3, 0, 70, 3);
      const planeMid = add("pink", "bandpass", 420, 0.55, 0.30, 15.7);
      const planeAir = add("white", "bandpass", 1600, 0.5, 0.06, 11.3);

      const libSub = add("brown", "lowpass", 190, 0.55, 0.26, 21.1);
      const libRoom = add("pink", "bandpass", 480, 0.5, 0.42, 16.3);
      const libAir = add("pink", "lowpass", 1900, 0.5, 0.16, 13.1);

      const whiteSoft = add("white", "highpass", 130, 0.5, 0.62, 18.1, 4600);
      const whiteWarm = add("pink", "lowpass", 2400, 0.5, 0.30, 14.9);

      const attachLfo = (hz, amount, targetParam) => {
        const osc = audioCtx.createOscillator();
        const modGain = audioCtx.createGain();
        osc.type = "sine"; osc.frequency.value = hz; modGain.gain.value = amount;
        osc.connect(modGain); modGain.connect(targetParam); osc.start();
        return osc;
      };
      const rainLfo = attachLfo(0.06, 0.055, rainShower.gain.gain);
      const planeLfo = attachLfo(0.04, 45, planeMid.filter.frequency);
      const libLfo = attachLfo(0.055, 90, libRoom.filter.frequency);

      sourceNode.sceneLayers = {
        rainBed, rainShower, rainDrops, rainLow,
        planeLow, planeMid, planeAir,
        libSub, libRoom, libAir,
        whiteSoft, whiteWarm
      };
      sourceNode.lfos = [rainLfo, planeLfo, libLfo];
    }
    if (audioCtx.state === "suspended") await audioCtx.resume();
  }
  function applyLiveVolume(timeConstant = 0.08) {
    if (!audioCtx || !soundOn || !gainNode) return;
    const volume = soundPrefs.volume / 100;
    const cfg = soundConfig[selectedSound] || soundConfig.rain;
    gainNode.gain.setTargetAtTime(volume * cfg.gain, audioCtx.currentTime, timeConstant);
  }
  function startSynthesizedScene(sceneKey, volume) {
    const layers = sourceNode.sceneLayers;
    const scenes = {
      rain: { rainBed: 0.58, rainShower: 0.26, rainDrops: 0.32, rainLow: 0.28 },
      airplane: { planeLow: 0.72, planeMid: 0.34, planeAir: 0.06 },
      library: { libSub: 0.28, libRoom: 0.44, libAir: 0.18 },
      white: { whiteSoft: 0.58, whiteWarm: 0.34 }
    };
    const scene = scenes[sceneKey] || scenes.rain;
    Object.entries(layers).forEach(([name, layer]) => {
      layer.gain.gain.setTargetAtTime(scene[name] || 0, audioCtx.currentTime, 0.28);
    });
    gainNode.gain.setTargetAtTime(volume * (soundConfig[sceneKey] || soundConfig.rain).gain, audioCtx.currentTime, 0.28);
  }
  async function startSound() {
    const reqId = ++soundRequestId;
    try {
      await ensureAudio();
      if (reqId !== soundRequestId) return;
      const volume = soundPrefs.volume / 100;
      soundOn = true;
      startSynthesizedScene(selectedSound, volume);
      updateSoundUi();
    } catch (err) {
      if (reqId !== soundRequestId) return;
      soundOn = false;
      updateSoundUi();
      showToast(translateText(err?.message || "사운드를 재생하지 못했어요. 다시 눌러 주세요."));
    }
  }
  function stopSound() {
    soundRequestId += 1;
    if (audioCtx && gainNode) gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.18);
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
    if (soundOn) startSound(); else showToast(formatSoundSelectedToast(sound));
  }
  function addSubject(name) {
    const clean = name.trim();
    if (!clean) { showToast(translateText("과목 이름을 입력해 주세요.")); return; }
    if (state.subjects.some(subject => subject.name.toLocaleLowerCase() === clean.toLocaleLowerCase())) { showToast(translateText("이미 있는 과목이에요.")); return; }
    const subject = { id: `subject-${Date.now()}-${Math.random().toString(36).slice(2,7)}`, name: clean };
    state.subjects.push(subject);
    subjectPresetsMap[subject.id] = defaultDurationPresets();
    saveSubjectPresetsMap();
    selectedSubjectId = subject.id; saveState();
    syncDurationForSelectedSubject();
    renderSubjectSelect(); updateStats();
    $("subjectNameInput").value = ""; $("subjectForm").hidden = true; $("addSubjectBtn").setAttribute("aria-expanded", "false"); showToast(formatAddedSubjectToast(clean));
    const activeChip = $("subjectChoices")?.querySelector(".subject-choice.active");
    activeChip?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
  }

  $("moonCaption").textContent = translateText("새로운 집중을 시작해요");

  const startButton = $("startBtn");
  let holdTimer = null;
  let holdTriggered = false;
  let startPressHapticFired = false;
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
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const needsDurationFirst = mode === "timer" && timerInterval === null && !sessionActive && breathingStartedAt === null && !breathingPaused && selectedMinutes <= 0;
    startPressHapticFired = !needsDurationFirst;
    if (startPressHapticFired) triggerHaptic("MEDIUM");
    const canHoldForBreathing = mode === "timer" || (mode === "pomodoro" && pomodoroPhase === "focus");
    if (!canHoldForBreathing || timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) return;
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
      startPressHapticFired = false;
      armClickSuppression();
      triggerHaptic("MEDIUM");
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
    startPressHapticFired = false;
    if (holdTriggered) { holdTriggered = false; armClickSuppression(); }
  });
  startButton.addEventListener("lostpointercapture", () => {
    if (holdTimer !== null) clearTimeout(holdTimer);
    holdTimer = null;
    startPressHapticFired = false;
    if (holdTriggered) { holdTriggered = false; armClickSuppression(); }
  });
  startButton.addEventListener("contextmenu", (event) => event.preventDefault());
  startButton.addEventListener("click", (event) => {
    const hadPointerHaptic = startPressHapticFired;
    startPressHapticFired = false;
    if (suppressHoldClick) {
      suppressHoldClick = false;
      if (suppressHoldTimer !== null) { clearTimeout(suppressHoldTimer); suppressHoldTimer = null; }
      event.preventDefault();
      return;
    }
    if (!hadPointerHaptic && !(mode === "timer" && timerInterval === null && !sessionActive && breathingStartedAt === null && !breathingPaused && selectedMinutes <= 0)) {
      triggerHaptic("MEDIUM");
    }
    startTimer();
  });
  bindButtonHaptic($("resetBtn"), () => sessionActive || timerInterval !== null || breathingStartedAt !== null || breathingPaused || (mode === "timer" && remainingSeconds !== selectedMinutes * 60) || (mode === "pomodoro" && (pomodoroPhase === "break" || pomodoroRound > 1 || remainingSeconds !== pomodoroConfig.focusMinutes * 60)) || (mode === "stopwatch" && stopwatchBaseSeconds > 0), "LIGHT");
  bindButtonHaptic($("skipBtn"), () => sessionActive || breathingStartedAt !== null || breathingPaused || (mode === "pomodoro" && (pomodoroPhase === "break" || pomodoroRound > 1)), "MEDIUM");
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
  $("pomodoroModeBtn")?.addEventListener("click", () => setMode("pomodoro"));
  $("stopwatchModeBtn").addEventListener("click", () => setMode("stopwatch"));
  $("dndToggleBtn")?.addEventListener("click", toggleDndMode);
  $("immersionToggleBtn")?.addEventListener("click", () => {
    immersionEnabled = !immersionEnabled;
    try { localStorage.setItem(IMMERSION_KEY, immersionEnabled ? "1" : "0"); } catch {}
    syncImmersionUi();
    if (!immersionEnabled) {
      cancelImmersion();
      showToast(translateText("몰입 모드를 껐어요."));
    } else if (canImmerseNow()) {
      scheduleImmersion(true);
    } else {
      showToast(translateText("시작 즉시 몰입 화면으로 전환해요."));
    }
  });
  function isPomodoroBusyForSwitch() {
    return (mode === "pomodoro" && (timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused || pomodoroPhase === "break" || pomodoroRound > 1)) ||
      (mode !== "pomodoro" && (modeStates.pomodoro?.sessionActive || modeStates.pomodoro?.pomodoroPhase === "break"));
  }
  function selectPomodoroPreset(preset, notify = false) {
    if (isPomodoroBusyForSwitch()) { showToast(translateText("시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.")); return; }
    pomodoroConfig = { ...preset };
    saveActivePomodoroConfig();
    pomodoroPhase = "focus";
    pomodoroRound = 1;
    if (mode === "pomodoro") {
      selectedMinutes = pomodoroConfig.focusMinutes;
      remainingSeconds = selectedMinutes * 60;
      lastMoonCaption = "";
      syncPomodoroPhaseUi();
      updateTimerDisplay();
      updateStatus("포모도로 준비 완료");
    } else {
      modeStates.pomodoro = {
        ...modeStates.pomodoro,
        sessionActive: false,
        sessionSubjectId: null,
        lastTrackedElapsed: 0,
        sessionLedger: [],
        remainingSeconds: pomodoroConfig.focusMinutes * 60,
        pomodoroPhase: "focus",
        pomodoroRound: 1
      };
    }
    renderPomodoroPresets();
    if (notify) showToast(formatPomodoroChipLabel(pomodoroConfig));
  }
  function renderPomodoroPresets() {
    const row = $("pomodoroRow");
    if (!row) return;
    pomodoroPresets = normalizePomodoroPresets(pomodoroPresets);
    row.replaceChildren();
    pomodoroPresets.forEach((preset, index) => {
      const item = document.createElement("div");
      item.className = "duration-preset-item";
      const chip = document.createElement("button");
      chip.type = "button";
      const isSelected = preset.focusMinutes === pomodoroConfig.focusMinutes &&
        preset.breakMinutes === pomodoroConfig.breakMinutes &&
        preset.rounds === pomodoroConfig.rounds;
      chip.className = "pomodoro-chip" + (isSelected ? " active" : "");
      const label = formatPomodoroChipLabel(preset);
      chip.textContent = label;
      let holdTimer = null;
      let holdTriggered = false;
      let pressX = 0;
      let pressY = 0;
      const cancelHold = () => {
        if (holdTimer !== null) { clearTimeout(holdTimer); holdTimer = null; }
      };
      const deleteRoutine = () => {
        if (pomodoroPresets.length <= 1) { showToast(translateText("기본 루틴은 최소 1개 이상 남겨 주세요.")); return; }
        triggerHaptic("LIGHT");
        if (!window.confirm(formatDeletePomodoroConfirm(label))) return;
        pomodoroPresets.splice(index, 1);
        savePomodoroPresets();
        if (isSelected && !isPomodoroBusyForSwitch()) {
          selectPomodoroPreset(pomodoroPresets[0], false);
        } else {
          renderPomodoroPresets();
        }
        showToast(translateText("포모도로 루틴을 삭제했어요."));
      };
      chip.addEventListener("pointerdown", event => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        holdTriggered = false;
        pressX = event.clientX;
        pressY = event.clientY;
        cancelHold();
        holdTimer = setTimeout(() => {
          holdTimer = null;
          holdTriggered = true;
          deleteRoutine();
        }, 750);
      });
      chip.addEventListener("pointermove", event => {
        if (holdTimer === null) return;
        if (Math.hypot(event.clientX - pressX, event.clientY - pressY) > 10) cancelHold();
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach(type => chip.addEventListener(type, cancelHold));
      chip.addEventListener("contextmenu", event => event.preventDefault());
      chip.addEventListener("click", event => {
        if (holdTriggered) { event.preventDefault(); event.stopPropagation(); holdTriggered = false; return; }
        selectPomodoroPreset(preset, false);
      });
      item.append(chip);
      row.appendChild(item);
    });
    requestAnimationFrame(() => syncChipRowFade(row));
    if (typeof window.stillUpdateFocusFit === "function") requestAnimationFrame(window.stillUpdateFocusFit);
  }
  $("addPomodoroPresetBtn")?.addEventListener("click", () => {
    const form = $("pomodoroCustomForm");
    if (!form) return;
    form.hidden = !form.hidden;
    if (!form.hidden) $("pomoFocusInput")?.focus();
  });
  $("pomodoroCustomForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const focusMinutes = Number($("pomoFocusInput")?.value);
    const breakMinutes = Number($("pomoBreakInput")?.value);
    const rawRounds = $("pomoRoundsInput")?.value;
    const rounds = rawRounds === "" || rawRounds === undefined ? 4 : Number(rawRounds);
    if (!Number.isInteger(focusMinutes) || focusMinutes < 1 || focusMinutes > 180 ||
        !Number.isInteger(breakMinutes) || breakMinutes < 1 || breakMinutes > 60 ||
        !Number.isInteger(rounds) || rounds < 0 || rounds > 12) {
      showToast(translateText("집중 1~180분, 휴식 1~60분, 횟수 0~12회로 입력해 주세요."));
      return;
    }
    const preset = { focusMinutes, breakMinutes, rounds };
    pomodoroPresets.push(preset);
    savePomodoroPresets();
    if ($("pomoFocusInput")) $("pomoFocusInput").value = "";
    if ($("pomoBreakInput")) $("pomoBreakInput").value = "";
    if ($("pomoRoundsInput")) $("pomoRoundsInput").value = "";
    $("pomodoroCustomForm").hidden = true;
    selectPomodoroPreset(preset, false);
    showToast(translateText("포모도로 루틴을 추가했어요."));
  });
  $("skipBreakBtn")?.addEventListener("click", () => {
    if (mode !== "pomodoro" || pomodoroPhase !== "break") return;
    triggerHaptic("LIGHT");
    advancePomodoroToNextFocus(false);
  });
  bindButtonHaptic($("stopwatchLapBtn"), () => mode === "stopwatch" && canRecordStopwatchLap(), "LIGHT");
  $("stopwatchLapBtn")?.addEventListener("click", recordStopwatchLap);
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
  function isTimerBusyForPresetSwitch() {
    if (mode === "timer") {
      return timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused;
    }
    return Boolean(modeStates.timer?.sessionActive);
  }
  function syncDurationForSelectedSubject() {
    const presets = getSubjectPresets(selectedSubjectId);
    if (!isTimerBusyForPresetSwitch()) {
      const remembered = subjectSelectedPresets[selectedSubjectId];
      const matched = remembered
        ? presets.find(p => p.name === remembered.label && Number(p.minutes) === Number(remembered.minutes))
        : null;
      if (matched) {
        selectedMinutes = Number(matched.minutes);
        selectedPresetLabel = matched.name;
        selectedPresetCustomName = matched.name === `${matched.minutes}분` ? "" : matched.name;
        remainingSeconds = selectedMinutes * 60;
      } else {
        selectedMinutes = 0;
        selectedPresetLabel = "0분";
        selectedPresetCustomName = "";
        remainingSeconds = 0;
      }
      if (mode === "timer") {
        updateTimerDisplay();
        updateStatus(selectedMinutes > 0 ? () => formatPresetSessionStatus() : "집중할 준비가 됐어요");
      }
    }
    renderDurationPresets();
    updateDurationTotal();
  }
  function selectDuration(minutes, label, isCustomName = false) {
    if (timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) { showToast(translateText("시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.")); return; }
    selectedMinutes = Number(minutes);
    selectedPresetCustomName = isCustomName ? String(label || "") : "";
    selectedPresetLabel = label || (selectedMinutes > 0 ? `${selectedMinutes}분` : "0분");
    remainingSeconds = selectedMinutes * 60;
    subjectSelectedPresets[selectedSubjectId] = selectedMinutes > 0
      ? { minutes: selectedMinutes, label: selectedPresetLabel }
      : null;
    updateDurationTotal(); updateTimerDisplay(); updateStatus(() => formatPresetSessionStatus());
    document.querySelectorAll("#durationRow [data-preset-minutes]").forEach(button => button.classList.toggle("active", button.dataset.presetMinutes === String(selectedMinutes) && button.dataset.presetName === selectedPresetLabel));
  }
  function renderDurationPresets() {
    const row = $("durationRow");
    if (!row) return;
    const activeSubjectId = selectedSubjectId;
    const customPresets = normalizeDurationPresets(getSubjectPresets(activeSubjectId));
    subjectPresetsMap[activeSubjectId] = customPresets;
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
        const list = getSubjectPresets(activeSubjectId);
        const removed = list[index];
        if (!removed) return;
        const displayName = removed.name === `${removed.minutes}분` ? formatDurationLabel(Number(removed.minutes)) : removed.name;
        if (!window.confirm(formatDeletePresetConfirm(displayName))) return;
        list.splice(index, 1);
        subjectPresetsMap[activeSubjectId] = list;
        saveSubjectPresetsMap();
        const sessionRunning = isTimerBusyForPresetSwitch();
        if (!sessionRunning && selectedPresetLabel === removed.name && selectedMinutes === Number(removed.minutes)) {
          selectedMinutes = 0; selectedPresetLabel = "0분"; selectedPresetCustomName = ""; remainingSeconds = 0;
          delete subjectSelectedPresets[activeSubjectId];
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
        }, 750);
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
    requestAnimationFrame(() => syncChipRowFade(row));
    if (typeof window.stillUpdateFocusFit === "function") requestAnimationFrame(window.stillUpdateFocusFit);
  }
  const isIosWheelDevice = (() => {
    if (typeof navigator === "undefined") return false;
    const ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/i.test(ua)) return true;
    return /Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1;
  })();
  function renderPresetMinutesSelectOptions() {
    const select = $("presetMinutesSelect");
    if (!select) return;
    const currentValue = select.value;
    const unit = translateText("분");
    const frag = document.createDocumentFragment();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = unit;
    frag.appendChild(placeholder);
    for (let m = 1; m <= 600; m++) {
      const opt = document.createElement("option");
      opt.value = String(m);
      opt.textContent = `${m}${unit}`;
      frag.appendChild(opt);
    }
    select.replaceChildren(frag);
    select.value = currentValue;
    select.classList.toggle("is-placeholder", !select.value);
  }
  function syncDurationInputControlMode() {
    const numInput = $("presetMinutesInput");
    const wheelSelect = $("presetMinutesSelect");
    if (!numInput || !wheelSelect) return;
    const timerControlsDisabled = mode !== "timer";
    if (isIosWheelDevice) {
      numInput.hidden = true;
      numInput.required = false;
      numInput.disabled = true;
      wheelSelect.hidden = false;
      wheelSelect.required = true;
      wheelSelect.disabled = timerControlsDisabled;
    } else {
      wheelSelect.hidden = true;
      wheelSelect.required = false;
      wheelSelect.disabled = true;
      numInput.hidden = false;
      numInput.required = true;
      numInput.disabled = timerControlsDisabled;
    }
  }
  renderPresetMinutesSelectOptions();
  syncDurationInputControlMode();
  $("presetMinutesSelect")?.addEventListener("change", (event) => {
    event.target.classList.toggle("is-placeholder", !event.target.value);
  });
  $("addDurationPresetBtn").addEventListener("click", () => {
    $("customDurationForm").hidden = !$("customDurationForm").hidden;
    if (!$("customDurationForm").hidden) $("presetNameInput")?.focus();
  });
  $("customDurationForm").addEventListener("submit", event => {
    event.preventDefault();
    const enteredName = $("presetNameInput").value.trim();
    const rawMinutes = isIosWheelDevice ? $("presetMinutesSelect")?.value : $("presetMinutesInput")?.value;
    const minutes = Number(rawMinutes);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) { showToast(translateText("1~600분 사이의 시간을 입력해 주세요.")); return; }
    const name = enteredName || `${minutes}분`;
    const list = getSubjectPresets(selectedSubjectId);
    const existing = list.findIndex(p => p.name === name);
    const preset = { name, minutes };
    if (existing >= 0) list[existing] = preset; else list.push(preset);
    subjectPresetsMap[selectedSubjectId] = list;
    saveSubjectPresetsMap();
    renderDurationPresets(); selectDuration(minutes, name, Boolean(enteredName));
    const newlyAddedBtn = $("durationRow")?.querySelector(`.duration-btn[data-preset-name="${CSS.escape(name)}"]`);
    newlyAddedBtn?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    $("presetNameInput").value = "";
    if ($("presetMinutesInput")) $("presetMinutesInput").value = "";
    if ($("presetMinutesSelect")) {
      $("presetMinutesSelect").value = "";
      $("presetMinutesSelect").classList.add("is-placeholder");
    }
    $("customDurationForm").hidden = true;
  });
  renderDurationPresets();
  $("clearDurationBtn")?.addEventListener("click", () => {
    if (timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) { showToast(translateText("시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요.")); return; }
    selectedMinutes = 0; selectedPresetLabel = "0분"; selectedPresetCustomName = ""; remainingSeconds = 0;
    delete subjectSelectedPresets[selectedSubjectId];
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
  $("subjectSelect").addEventListener("change", event => { selectedSubjectId = event.target.value; syncDurationForSelectedSubject(); renderSubjectSelect(); });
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
      state = defaultState(); selectedSubjectId = state.subjects[0].id; sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0; sessionLedger = [];
      modeStates.timer = { sessionActive: false, sessionSubjectId: null, lastTrackedElapsed: 0, sessionLedger: [], stopwatchLaps: [], remainingSeconds: 0, timerMinutes: 0 };
      modeStates.pomodoro = { sessionActive: false, sessionSubjectId: null, lastTrackedElapsed: 0, sessionLedger: [], stopwatchLaps: [], remainingSeconds: pomodoroConfig.focusMinutes * 60, pomodoroPhase: "focus", pomodoroRound: 1 };
      modeStates.stopwatch = { sessionActive: false, sessionSubjectId: null, lastTrackedElapsed: 0, sessionLedger: [], stopwatchLaps: [], remainingSeconds: 0 };
      pomodoroPhase = "focus"; pomodoroRound = 1; pomodoroSoundPausedForBreak = false;
      pomodoroPresets = DEFAULT_POMODORO_PRESETS.map(p => ({ ...p }));
      pomodoroConfig = { ...pomodoroPresets[0] };
      try { localStorage.removeItem(POMODORO_PRESETS_KEY); localStorage.removeItem(POMODORO_ACTIVE_KEY); } catch {}
      stopwatchLaps = []; renderStopwatchLaps();
      stopClockOnly(); $("subjectSelect").disabled = false; stopSound();
      selectedMinutes = mode === "pomodoro" ? pomodoroConfig.focusMinutes : 0; selectedPresetLabel = "0분"; selectedPresetCustomName = ""; remainingSeconds = mode === "pomodoro" ? selectedMinutes * 60 : 0; stopwatchBaseSeconds = 0;
      Object.keys(subjectSelectedPresets).forEach(k => delete subjectSelectedPresets[k]);
      subjectPresetsMap = { [selectedSubjectId]: defaultDurationPresets() };
      try { localStorage.removeItem(SUBJECT_PRESETS_KEY); localStorage.removeItem(PRESET_KEY); localStorage.removeItem(LEGACY_PRESET_KEY); } catch {}
      saveSubjectPresetsMap();
      try { localStorage.removeItem("still-focus-footprint-v1"); } catch {}
      clearActiveSessionSnapshot();
      syncBackgroundNotifications(false);
      recordsView = "today"; recordsOffset = 0; recordsSelectedKey = null;
      saveState(); renderSubjectSelect(); renderDurationPresets(); renderPomodoroPresets(); syncPomodoroPhaseUi(); updateStats(); updateTimerDisplay(); updateStatus(mode === "pomodoro" ? "포모도로 준비 완료" : "집중할 준비가 됐어요");
      window.dispatchEvent(new CustomEvent("still:records-reset"));
      showToast(translateText("기록과 과목을 초기화했어요."));
    }
  });
  const resumeSoundIfActive = () => {
    if (soundOn && audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      saveActiveSessionSnapshot();
      syncBackgroundNotifications(true);
    } else {
      if (timerInterval !== null) tick();
      syncBackgroundNotifications(false);
      resumeSoundIfActive();
      refreshDndStatus();
    }
  });
  if (window.Capacitor?.Plugins?.App?.addListener) {
    try {
      window.Capacitor.Plugins.App.addListener("appStateChange", ({ isActive }) => {
        if (!isActive) {
          saveActiveSessionSnapshot();
          syncBackgroundNotifications(true);
        } else {
          if (timerInterval !== null) tick();
          syncBackgroundNotifications(false);
          resumeSoundIfActive();
          refreshDndStatus();
        }
      });
    } catch {}
  }
  window.addEventListener("pageshow", resumeSoundIfActive);
  window.addEventListener("focus", resumeSoundIfActive);
  window.addEventListener("pagehide", () => {
    saveActiveSessionSnapshot();
    if (audioCtx && audioCtx.state === "running") audioCtx.suspend().catch(() => {});
  });
  function isWideSplitViewport() {
    return Boolean(window.matchMedia && window.matchMedia("(min-width: 860px), (orientation: landscape) and (min-width: 560px)").matches);
  }
  function updateFocusFit() {
    const subjectForm = $("subjectForm");
    const durationForm = $("customDurationForm");
    const pomoForm = $("pomodoroCustomForm");
    if (document.body.dataset.activeScreen !== "focus") return;
    if (isWideSplitViewport()) {
      document.body.classList.remove("focus-compact");
      syncAllChipRowFades();
      if (typeof window.stillSyncIntroMoon === "function") window.stillSyncIntroMoon();
      return;
    }
    if ((subjectForm && !subjectForm.hidden) || (durationForm && !durationForm.hidden) || (pomoForm && !pomoForm.hidden)) return;
    document.body.classList.remove("focus-compact");
    if (document.documentElement.scrollHeight > window.innerHeight + 2) {
      document.body.classList.add("focus-compact");
    }
    syncAllChipRowFades();
    if (typeof window.stillSyncIntroMoon === "function") window.stillSyncIntroMoon();
  }
  ["subjectChoices", "durationRow", "pomodoroRow", "stopwatchLapRow"].forEach(id => {
    const row = $(id);
    if (row) row.addEventListener("scroll", () => syncChipRowFade(row), { passive: true });
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAllChipRowFades).catch(() => {});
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
    if (!intro) return;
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

      const rightTarget = document.querySelector("#focusCard .timer-display");
      const focusCardEl = $("focusCard");
      if (isWideSplitViewport() && rightTarget && focusCardEl) {
        const rightRect = rightTarget.getBoundingClientRect();
        const cardRect = focusCardEl.getBoundingClientRect();
        if (rightRect.width > 0 && cardRect.height > 0) {
          intro.style.setProperty("--intro-copy-center-x", `${rightRect.left + rightRect.width / 2 - screenRect.left}px`);
          intro.style.setProperty("--intro-copy-top", `${cardRect.top + cardRect.height / 2 - screenRect.top}px`);
        }
      } else {
        intro.style.removeProperty("--intro-copy-center-x");
        intro.style.removeProperty("--intro-copy-top");
      }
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
  document.querySelectorAll("[data-records-view]").forEach(btn => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.recordsView;
      if (!["today", "week", "month"].includes(next) || next === recordsView) return;
      recordsView = next;
      recordsOffset = 0;
      recordsSelectedKey = null;
      updateStats();
    });
  });
  $("recordsPrevBtn")?.addEventListener("click", () => {
    recordsOffset -= 1;
    recordsSelectedKey = null;
    updateStats();
  });
  $("recordsNextBtn")?.addEventListener("click", () => {
    if (recordsOffset >= 0) return;
    recordsOffset += 1;
    recordsSelectedKey = null;
    updateStats();
  });
  function restoreOrCatchUpSession() {
    let snap = null;
    try {
      const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
      if (!raw) return;
      snap = JSON.parse(raw);
    } catch { return; }
    if (!snap || !["timer", "pomodoro", "stopwatch"].includes(snap.mode)) return;

    if (snap.selectedSubjectId && state.subjects.some(s => s.id === snap.selectedSubjectId)) {
      selectedSubjectId = snap.selectedSubjectId;
    }
    mode = snap.mode;
    if (snap.pomodoroConfig) {
      const norm = normalizePomodoroPreset(snap.pomodoroConfig);
      if (norm) pomodoroConfig = norm;
    }
    pomodoroPhase = snap.pomodoroPhase === "break" ? "break" : "focus";
    pomodoroRound = Math.max(1, Number(snap.pomodoroRound || 1));

    $("timerModeBtn")?.classList.toggle("active", mode === "timer");
    $("pomodoroModeBtn")?.classList.toggle("active", mode === "pomodoro");
    $("stopwatchModeBtn")?.classList.toggle("active", mode === "stopwatch");
    $("timerModeBtn")?.setAttribute("aria-pressed", String(mode === "timer"));
    $("pomodoroModeBtn")?.setAttribute("aria-pressed", String(mode === "pomodoro"));
    $("stopwatchModeBtn")?.setAttribute("aria-pressed", String(mode === "stopwatch"));
    syncModeDurationVisibility();
    if ($("sessionLabel")) $("sessionLabel").textContent = translateText(mode === "stopwatch" ? "스톱워치" : mode === "pomodoro" ? "포모도로" : "집중 세션");
    $("resetBtn")?.setAttribute("aria-label", translateText(mode === "stopwatch" ? "스톱워치 초기화" : "타이머 초기화"));

    const targetSubjectId = snap.sessionSubjectId || selectedSubjectId;
    if (!snap.running) {
      if (!snap.sessionActive && pomodoroPhase !== "break") {
        clearActiveSessionSnapshot();
        return;
      }
      sessionActive = Boolean(snap.sessionActive);
      sessionSubjectId = snap.sessionSubjectId || targetSubjectId;
      selectedMinutes = Number(snap.selectedMinutes || 0);
      remainingSeconds = Math.max(0, Number(snap.remainingSeconds || 0));
      stopwatchBaseSeconds = Math.max(0, Number(snap.stopwatchBaseSeconds || 0));
      lastTrackedElapsed = Math.max(0, Number(snap.lastTrackedElapsed || 0));
      renderSubjectSelect();
      updateTimerDisplay();
      updateStatus("일시정지했어요");
      return;
    }

    const now = Date.now();
    const lastWall = Math.min(now, Number(snap.lastSavedWallMs || now));
    if (mode === "timer" || mode === "pomodoro") {
      const snapEndAt = Number(snap.endAt || now);
      const creditEndMs = Math.min(now, snapEndAt);
      if ((mode === "timer" || pomodoroPhase === "focus") && creditEndMs > lastWall) {
        const credited = creditOfflineStudyWindow(lastWall, creditEndMs, targetSubjectId, mode);
        if (credited > 0) saveState();
      }
      if (now >= snapEndAt) {
        if (mode === "timer" || pomodoroPhase === "focus") {
          state.sessions = (state.sessions || 0) + 1;
          saveState();
          showToast(translateText("백그라운드 집중 시간이 기록되었어요!"));
        }
        clearActiveSessionSnapshot();
        sessionActive = false;
        sessionSubjectId = null;
        lastTrackedElapsed = 0;
        if (mode === "pomodoro") {
          pomodoroPhase = "focus";
          pomodoroRound = 1;
          selectedMinutes = pomodoroConfig.focusMinutes;
          remainingSeconds = selectedMinutes * 60;
          syncPomodoroPhaseUi();
        } else {
          selectedMinutes = Number(snap.selectedMinutes || 0);
          remainingSeconds = selectedMinutes * 60;
        }
        renderSubjectSelect();
        updateStats();
        updateTimerDisplay();
        return;
      }
      selectedMinutes = Number(snap.selectedMinutes || (pomodoroPhase === "break" ? pomodoroConfig.breakMinutes : pomodoroConfig.focusMinutes));
      selectedPresetLabel = snap.selectedPresetLabel || (selectedMinutes > 0 ? `${selectedMinutes}분` : "0분");
      selectedPresetCustomName = snap.selectedPresetCustomName || "";
      if (mode === "timer" && selectedMinutes > 0) {
        subjectSelectedPresets[selectedSubjectId] = { minutes: selectedMinutes, label: selectedPresetLabel };
      }
      remainingSeconds = Math.max(1, Math.ceil((snapEndAt - now) / 1000));
      endAt = snapEndAt;
      sessionActive = mode !== "pomodoro" || pomodoroPhase === "focus";
      sessionSubjectId = sessionActive ? targetSubjectId : null;
      lastTrackedElapsed = sessionActive ? Math.max(0, selectedMinutes * 60 - remainingSeconds) : 0;
      renderDurationPresets();
      renderSubjectSelect();
      updateStats();
      startActualTimer();
      return;
    }

    // Stopwatch running
    if (now > lastWall) {
      const credited = creditOfflineStudyWindow(lastWall, now, targetSubjectId, "stopwatch");
      if (credited > 0) saveState();
    }
    const baseAtStart = snap.stopwatchStartedAt ? Math.floor((now - Number(snap.stopwatchStartedAt)) / 1000) : 0;
    stopwatchBaseSeconds = Math.max(0, Number(snap.stopwatchBaseSeconds || 0) + Math.max(0, baseAtStart));
    sessionActive = true;
    sessionSubjectId = targetSubjectId;
    lastTrackedElapsed = stopwatchBaseSeconds;
    renderSubjectSelect();
    updateStats();
    startActualTimer();
  }
  syncImmersionUi();
  syncDndUi();
  refreshDndStatus();
  renderPomodoroPresets();
  syncModeDurationVisibility();
  renderSubjectSelect(); applyTheme(savedTheme || "sand", false, true); updateStats(); updateTimerDisplay(); updateStatus("집중할 준비가 됐어요"); updateSoundUi();
  restoreOrCatchUpSession();
  document.addEventListener("pointerdown", () => {
    if (canImmerseNow() || document.body.classList.contains("is-immersed")) wakeImmersionControls();
  }, { passive: true });
  document.addEventListener("keydown", () => {
    if (canImmerseNow() || document.body.classList.contains("is-immersed")) wakeImmersionControls();
  });
  document.addEventListener("mousemove", (event) => {
    if (!canImmerseNow() && !document.body.classList.contains("is-immersed")) return;
    if (lastImmersionMousePos.x >= 0 && Math.hypot(event.clientX - lastImmersionMousePos.x, event.clientY - lastImmersionMousePos.y) < 4) return;
    lastImmersionMousePos = { x: event.clientX, y: event.clientY };
    wakeImmersionControls();
  }, { passive: true });
  window.addEventListener("still:screen-change", (event) => {
    if (event.detail?.target !== "focus") cancelImmersion();
    else if (canImmerseNow()) wakeImmersionControls();
  });
  if (typeof window.stillSyncIntroMoon === "function") window.stillSyncIntroMoon();
  requestAnimationFrame(updateFocusFit);
  document.addEventListener("dblclick", (event) => { event.preventDefault(); }, { passive: false });
  ["gesturestart", "gesturechange", "gestureend"].forEach((type) => {
    document.addEventListener(type, (event) => { event.preventDefault(); }, { passive: false });
  });
  ["touchstart", "touchmove"].forEach((type) => {
    document.addEventListener(type, (event) => {
      if (event.touches && event.touches.length > 1) event.preventDefault();
    }, { passive: false });
  });
  let lastTouchEndAt = 0;
  document.addEventListener("touchend", (event) => {
    const now = Date.now();
    const interactive = event.target?.closest?.("button, input, select, textarea, a, label, [role='button'], [role='checkbox']");
    if (!interactive && now - lastTouchEndAt <= 350) {
      event.preventDefault();
    }
    lastTouchEndAt = now;
  }, { passive: false });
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
    const scrollStrip = targetEl.closest('.subject-choices, .duration-row, .pomodoro-row, .stopwatch-lap-row');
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
