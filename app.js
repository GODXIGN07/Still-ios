(() => {
  const $ = (id) => document.getElementById(id);
  const LANGUAGE_KEY = "still-language-v1";
  const translations = {
    "지금 이 순간에 집중하세요.":"Focus on this moment", "오늘의 집중 시간을":"Your focus time for today", "만들어 볼까요?":"Shall we make it?", "오늘 공부할 과목":"Today's subjects", "과목별로 시간을 모아요":"Track time by subject", "과목 추가":"Add subject", "과목 만들기":"Add subject", "집중할 준비가 됐어요":"Ready to focus", "타이머":"Timer", "스톱워치":"Stopwatch", "집중 시작":"Start focusing", "집중 시간 선택":"Choose focus time", "시간 버튼 이름":"Preset name", "시간(분)":"Time (minutes)", "버튼 만들기":"Create preset", "집중 사운드":"Focus sounds", "소리는 기기에서 생성돼요":"Sounds are generated on your device", "빗소리":"Rain", "차분한 빗방울":"Gentle raindrops", "비행기":"Airplane", "일정한 저음":"Steady low hum", "도서관":"Library", "부드러운 룸 노이즈":"Soft room noise", "화이트 노이즈":"White noise", "사운드 재생":"Play sound", "볼륨":"Volume", "오늘의 기록":"Today's records", "과목별 누적":"Subject totals", "오늘 기록":"Today", "오늘 집중":"Focused today", "완료 세션":"Completed sessions", "연속 기록":"Day streak", "아직 기록이 없어요. 첫 집중을 시작해 보세요.":"No records yet. Start your first focus session.", "분위기 테마":"Appearance theme", "편안한 색으로 집중해요":"Choose a calming color", "세이지":"Sage", "라벤더":"Lavender", "오션":"Ocean", "샌드":"Sand", "집중":"Focus", "사운드":"Sounds", "기록":"Records", "설정":"Settings", "기록 초기화":"Reset records", "언어 / Language":"Language", "앱 표시 언어":"App language", "기록 관리":"Record management", "저장된 공부 기록 관리":"Manage saved study records", "과목 설정":"Subject settings", "기록할 과목":"Subject to track", "새 과목 이름":"New subject name", "타이머 및 스톱워치":"Timer and stopwatch", "시간 측정 방식":"Time mode", "달이 차오를수록 집중도 쌓여요":"As the moon fills, your focus grows", "타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요.":"When the timer ends, your focus time is saved to the selected subject.", "집중은 작은 선택에서 시작돼요.":"Focus starts with a small choice.", "새로운 집중을 시작해요":"Start a new focus session", "초승달처럼 집중이 차오르고 있어요":"Focus is growing like a crescent moon", "반달을 지나고 있어요":"You are halfway there", "보름달을 향해 가고 있어요":"Moving toward a full moon", "보름달처럼 꽉 채웠어요":"Fully focused, like a full moon", "집중 세션":"FOCUS SESSION", "기타":"Other", "25분":"25 min", "50분":"50 min", "90분":"90 min", "25분 집중 세션":"25 min focus session", "50분 집중 세션":"50 min focus session", "90분 집중 세션":"90 min focus session" 
  };
  Object.assign(translations, {"선택한 시간":"Selected time", "시간":"h", "분":"min", "1시간":"1 hour", "시간 초기화":"Reset time"});
  const englishToKorean = Object.fromEntries(Object.entries(translations).map(([ko,en])=>[en,ko]));
  const extraTranslations = {
    ja: {"지금 이 순간에 집중하세요.":"今この瞬間に集中しましょう。","오늘의 집중 시간을":"今日の集中時間を","만들어 볼까요?":"始めてみましょうか？","오늘 공부할 과목":"今日勉強する科目","과목별로 시간을 모아요":"科目ごとに時間を記録します","과목 추가":"科目を追加","과목 만들기":"科目を追加","집중할 준비가 됐어요":"集中する準備ができました","타이머":"タイマー","스톱워치":"ストップウォッチ","집중 시작":"集中を始める","집중 시간 선택":"集中時間を選択","시간 버튼 이름":"プリセット名","시간(분)":"時間（分）","버튼 만들기":"作成","집중 사운드":"集中サウンド","소리는 기기에서 생성돼요":"サウンドは端末上で生成されます","빗소리":"雨音","차분한 빗방울":"穏やかな雨音","비행기":"飛行機","일정한 저음":"一定の低い音","도서관":"図書館","부드러운 룸 노이즈":"穏やかな環境音","화이트 노이즈":"ホワイトノイズ","사운드 재생":"サウンドを再生","볼륨":"音量","오늘의 기록":"今日の記録","과목별 누적":"科目別の合計","오늘 기록":"今日の記録","오늘 집중":"今日の集中時間","완료 세션":"完了したセッション","연속 기록":"連続記録","아직 기록이 없어요. 첫 집중을 시작해 보세요.":"記録はまだありません。最初の集中セッションを始めましょう。","분위기 테마":"カラーテーマ","편안한 색으로 집중해요":"落ち着く色を選びましょう","세이지":"セージ","라벤더":"ラベンダー","오션":"オーシャン","샌드":"サンド","집중":"集中","사운드":"サウンド","기록":"記録","설정":"設定","기록 초기화":"記録をリセット","언어":"言語","앱 표시 언어":"アプリの表示言語","기록 관리":"記録管理","저장된 공부 기록 관리":"保存した学習記録を管理","과목 설정":"科目設定","기록할 과목":"記録する科目","새 과목 이름":"新しい科目名","타이머 및 스톱워치":"タイマーとストップウォッチ","시간 측정 방식":"時間の計測方法","달이 차오를수록 집중도 쌓여요":"月が満ちるように集中も積み重なります","타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요.":"タイマーが終了すると、選択した科目に集中時間が記録されます。","집중은 작은 선택에서 시작돼요.":"集中は小さな選択から始まります。", "새로운 집중을 시작해요":"新しい集中を始めましょう", "초승달처럼 집중이 차오르고 있어요":"三日月のように集中が満ちていきます", "반달을 지나고 있어요":"半月を過ぎました", "보름달을 향해 가고 있어요":"満月に向かって集中しています", "보름달처럼 꽉 채웠어요":"満月のように集中できました", "집중 세션":"集中セッション", "기타":"その他", "25분":"25分", "50분":"50分", "90분":"90分", "25분 집중 세션":"25分の集中セッション", "50분 집중 세션":"50分の集中セッション", "90분 집중 세션":"90分の集中セッション"},
    zh: {"지금 이 순간에 집중하세요.":"专注于此刻。","오늘의 집중 시간을":"今天的专注时长","만들어 볼까요?":"开始吧？","오늘 공부할 과목":"今天学习的科目","과목별로 시간을 모아요":"按科目记录时间","과목 추가":"添加科目","과목 만들기":"添加科目","집중할 준비가 됐어요":"已准备好专注","타이머":"计时器","스톱워치":"秒表","집중 시작":"开始专注","집중 시간 선택":"选择专注时长","시간 버튼 이름":"预设名称","시간(분)":"时间（分钟）","버튼 만들기":"创建","집중 사운드":"专注音效","소리는 기기에서 생성돼요":"声音由设备生成","빗소리":"雨声","차분한 빗방울":"轻柔雨滴声","비행기":"飞机","일정한 저음":"平稳低频声","도서관":"图书馆","부드러운 룸 노이즈":"柔和环境音","화이트 노이즈":"白噪音","사운드 재생":"播放声音","볼륨":"音量","오늘의 기록":"今日记录","과목별 누적":"各科目累计","오늘 기록":"今日记录","오늘 집중":"今日专注","완료 세션":"完成次数","연속 기록":"连续记录","아직 기록이 없어요. 첫 집중을 시작해 보세요.":"还没有记录。开始你的第一次专注吧。","분위기 테마":"主题颜色","편안한 색으로 집중해요":"选择舒适的颜色","세이지":"鼠尾草绿","라벤더":"薰衣草紫","오션":"海洋蓝","샌드":"沙色","집중":"专注","사운드":"音效","기록":"记录","설정":"设置","기록 초기화":"清除记录","언어":"语言","앱 표시 언어":"应用显示语言","기록 관리":"记录管理","저장된 공부 기록 관리":"管理已保存的学习记录","과목 설정":"科目设置","기록할 과목":"要记录的科目","새 과목 이름":"新科目名称","타이머 및 스톱워치":"计时器和秒表","시간 측정 방식":"计时方式","달이 차오를수록 집중도 쌓여요":"专注如月光般逐渐累积","타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요.":"计时结束后，专注时长将记录到所选科目。","집중은 작은 선택에서 시작돼요.":"专注始于一个小小的选择。", "새로운 집중을 시작해요":"开始新的专注", "초승달처럼 집중이 차오르고 있어요":"专注如新月般逐渐增长", "반달을 지나고 있어요":"专注已过半", "보름달을 향해 가고 있어요":"正朝满月迈进", "보름달처럼 꽉 채웠어요":"像满月一样充满专注", "집중 세션":"专注时段", "기타":"其他", "25분":"25分钟", "50분":"50分钟", "90분":"90分钟", "25분 집중 세션":"25分钟专注时段", "50분 집중 세션":"50分钟专注时段", "90분 집중 세션":"90分钟专注时段"}
  };
  // Complete the translations for interface copy that was previously left in Korean.
  const missingTranslations = {
    en: {
      "당신만의 방식으로 집중하세요.": "Focus in your own way.",
      "당신만의 분위기를 만들어 보세요.": "Create your own atmosphere.",
      "실제 녹음 음원이 아닌 생성형 사운드 효과예요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "These are generated sound effects, not actual recordings. Start at a low volume when using headphones.",
      "작은 걸음들이 모여 큰 변화를 만듭니다.": "Small steps add up to big changes.",
      "사운드 정지": "Stop sound", "집중 사운드": "Focus sounds", "일정한 배경음": "Steady background noise",
      "타이머": "Timer", "스톱워치": "Stopwatch", "분위기 테마": "Color theme",
      "편안한 색으로 집중해요": "Focus with calming colors", "기록 관리": "Record management",
      "저장된 공부 기록 관리": "Manage saved study records", "기록 초기화": "Reset records",
      "앱 표시 언어": "App display language", "세이지": "Sage", "라벤더": "Lavender", "오션": "Ocean", "샌드": "Sand",
      "기타": "Other", "1분": "1 min", "0분": "0 min", "1분 미만": "Less than 1 min"
    },
    ja: {
      "당신만의 방식으로 집중하세요.": "自分らしい方法で集中しましょう。",
      "당신만의 분위기를 만들어 보세요.": "自分だけの雰囲気を作りましょう。",
      "실제 녹음 음원이 아닌 생성형 사운드 효과예요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "実際の録音ではなく、生成されたサウンドエフェクトです。イヤホン使用時は音量を小さくして始めてください。",
      "작은 걸음들이 모여 큰 변화를 만듭니다.": "小さな一歩が集まって大きな変化になります。",
      "사운드 정지": "サウンドを停止", "집중 사운드": "集中サウンド", "일정한 배경음": "一定の環境音",
      "타이머": "タイマー", "스톱워치": "ストップウォッチ", "분위기 테마": "カラーテーマ",
      "편안한 색으로 집중해요": "落ち着く色で集中しましょう", "기록 관리": "記録管理",
      "저장된 공부 기록 관리": "保存した学習記録を管理", "기록 초기화": "記録をリセット",
      "앱 표시 언어": "アプリの表示言語", "세이지": "セージ", "라벤더": "ラベンダー", "오션": "オーシャン", "샌드": "サンド",
      "기타": "その他", "1분": "1分", "0분": "0分", "1분 미만": "1分未満"
    },
    zh: {
      "당신만의 방식으로 집중하세요.": "用自己的方式专注。",
      "당신만의 분위기를 만들어 보세요.": "营造属于自己的氛围。",
      "실제 녹음 음원이 아닌 생성형 사운드 효과예요. 이어폰 사용 시 볼륨을 낮게 시작하세요.": "这些是生成式音效，并非真实录音。使用耳机时请从较低音量开始。",
      "작은 걸음들이 모여 큰 변화를 만듭니다.": "点滴积累，成就巨大改变。",
      "사운드 정지": "停止播放", "집중 사운드": "专注音效", "일정한 배경음": "稳定背景音",
      "타이머": "计时器", "스톱워치": "秒表", "분위기 테마": "主题颜色",
      "편안한 색으로 집중해요": "用舒适的颜色专注", "기록 관리": "记录管理",
      "저장된 공부 기록 관리": "管理已保存的学习记录", "기록 초기화": "重置记录",
      "앱 표시 언어": "应用显示语言", "세이지": "鼠尾草绿", "라벤더": "薰衣草紫", "오션": "海洋蓝", "샌드": "沙色",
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
  Object.assign(translations, dynamicCopy.en);
  Object.assign(extraTranslations.ja, dynamicCopy.ja);
  Object.assign(extraTranslations.zh, dynamicCopy.zh);
  let currentLanguage = "ko";
  const originalTextNodes = new WeakMap();
  const originalAttributes = new WeakMap();
  function translateText(korean) {
    if (currentLanguage === "ko") return korean;
    if (currentLanguage === "en") return translations[korean] || korean;
    return extraTranslations[currentLanguage]?.[korean] || translations[korean] || korean;
  }
  function applyLanguage(lang, persist=true) {
    // Language changes must never reset the user's appearance preference.
    const themeBeforeLanguage = THEMES.includes(document.body.dataset.theme)
      ? document.body.dataset.theme
      : (() => { try { const stored = localStorage.getItem(THEME_KEY); return THEMES.includes(stored) ? stored : "sand"; } catch { return "sand"; } })();
    const chosen = ["ko","en","ja","zh"].includes(lang) ? lang : "ko";
    currentLanguage = chosen;
    document.documentElement.lang = chosen;
    const map = chosen === "en" ? translations : chosen === "ko" ? englishToKorean : extraTranslations[chosen];
    document.querySelectorAll("[data-ko][data-en]").forEach(el => { el.textContent = chosen === "en" ? el.dataset.en : chosen === "ko" ? el.dataset.ko : (extraTranslations[chosen][el.dataset.ko] || el.dataset.ko); });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if(node.parentElement?.closest(".brand-mark, h1, script, style")) return;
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
    if ($("durationTotal")) $("durationTotal").hidden = mode === "stopwatch";
    if ($("sessionLabel")) $("sessionLabel").textContent = translateText(mode === "stopwatch" ? "스톱워치" : "집중 세션");
    if ($("modeHint")) $("modeHint").textContent = translateText(mode === "timer" ? "타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요." : "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.");
    if ($("startText")) $("startText").textContent = breathingStartedAt !== null ? "심호흡 건너뛰기" : translateText(mode === "timer" ? "집중 시작" : "스톱워치 시작");
    if ($("resetBtn")) $("resetBtn").setAttribute("aria-label", translateText(mode === "timer" ? "타이머 초기화" : "스톱워치 초기화"));
    if ($("timerStatus")) {
      const statusSource = lastStatusText === "스톱워치 준비 완료" ? "스톱워치 준비 완료" : lastStatusText;
      $("timerStatus").textContent = translateText(statusSource);
    }
    if ($("moonCaption") && lastMoonCaption) { $("moonCaption").textContent = translateText(lastMoonCaption); }
    if (typeof renderSubjectSelect === "function") renderSubjectSelect();
    if (typeof renderSubjectRecords === "function") renderSubjectRecords();
    if (typeof updateSoundUi === "function") updateSoundUi();
    if(persist) try{localStorage.setItem(LANGUAGE_KEY,chosen)}catch{}
    // Re-apply the exact theme that was active before translating the interface.
    // This also repairs any stale theme button/body state without falling back to Sage.
    if (typeof applyTheme === "function") applyTheme(themeBeforeLanguage, false);
  }

  const STORAGE_KEY = "still-focus-data-v1";
  const SUBJECT_STORAGE_KEY = "still-focus-subject-data-v2";
  const THEME_KEY = "still-focus-theme-v1";
  const PRESET_KEY = "still-focus-custom-presets-v1";
  const soundNames = { rain: "빗소리", airplane: "비행기", library: "도서관", white: "화이트 노이즈" };
  // Each scene uses its own layered sound design rather than applying one filter to the same noise.
  const soundConfig = {
    rain: { gain: 0.72 }, airplane: { gain: 0.78 }, library: { gain: 0.58 }, white: { gain: 0.52 }
  };
  const THEMES = ["sage", "lavender", "ocean", "sand"];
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
  let customPresets = (() => { try { const value = JSON.parse(localStorage.getItem(PRESET_KEY) || "[]"); return Array.isArray(value) ? value.filter(p => p && typeof p.name === "string" && Number.isFinite(Number(p.minutes)) && Number(p.minutes) >= 1 && Number(p.minutes) <= 600) : []; } catch { return []; } })();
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
  let audioCtx = null, sourceNode = null, filterNode = null, gainNode = null;
  let soundOn = false;
  let selectedSound = "rain";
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
      const response = await fetch(rainRecordingUrl);
      if (!response.ok) throw new Error("빗소리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.");
      rainBuffer = await audioCtx.decodeAudioData(await response.arrayBuffer());
      return rainBuffer;
    })();
    try { return await rainBufferPromise; } catch (err) { rainBufferPromise = null; throw err; }
  }
  function scheduleRainSections() {
    if (!audioCtx || !rainBuffer || !rainGain || !soundOn || selectedSound !== "rain") return;
    const now = audioCtx.currentTime;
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
  function updateMoon(progress) {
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
    const litPath = $("moonLitPath");
    const clipPath = $("moonLitClip");
    // Mirror the current illumination horizontally (Y-axis symmetry) while preserving its 45-degree orientation.
    const rotation = "translate(160 0) scale(-1 1) rotate(25 80 80)";
    if (litPath) {
      litPath.setAttribute("d", phasePath);
      litPath.setAttribute("transform", rotation);
      litPath.setAttribute("clip-path", "url(#moonSurfaceClip)");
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
    const ring = $("timerProgress");
    const circumference = 2 * Math.PI * 73;
    ring.style.strokeDasharray = `${circumference}`;
    ring.style.strokeDashoffset = `${circumference * (1 - amount)}`;
    const captions = amount < 0.04 ? (sessionActive && mode === "timer" ? "초승달처럼 집중이 차오르고 있어요" : "새로운 집중을 시작해요") : amount < 0.38 ? "초승달처럼 집중이 차오르고 있어요" : amount < 0.62 ? "반달을 지나고 있어요" : amount < 0.96 ? "보름달을 향해 가고 있어요" : "보름달처럼 꽉 채웠어요";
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
    if (!idleTipMode && caption !== lastMoonCaption) { lastMoonCaption = caption; $("moonCaption").textContent = translateText(caption); }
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
      updateMoon((shown % 3600) / 3600);
    }
    document.title = `${$("timerDisplay").textContent} · still.`;
  }
  let lastStatusText = "집중할 준비가 됐어요";
  function updateStatus(text) { lastStatusText = text; $("timerStatus").textContent = translateText(text); }
  function updateSoundUi() {
    const button = $("soundToggleBtn");
    button.textContent = soundOn ? `Ⅱ ${translateText("사운드 정지")}` : `▶ ${translateText("사운드 재생")}`;
    button.style.color = soundOn ? "var(--theme-accent)" : "";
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
      const empty = document.createElement("span"); empty.className = "timeline-empty"; empty.textContent = "아직 오늘의 공부 기록이 없어요."; track.appendChild(empty);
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
        if (sessionActive) updateStatus(`${subject.name || translateText("기타")} 공부 중이에요`);
      });
      choices.appendChild(button);
    });
    if (!state.subjects.some(subject => subject.id === selectedSubjectId)) selectedSubjectId = state.subjects[0]?.id || "other";
    select.value = selectedSubjectId;
    select.disabled = false;
    $("addSubjectBtn").disabled = false;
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
      const p = document.createElement("p"); p.className = "empty-record muted"; p.textContent = "아직 기록이 없어요. 첫 집중을 시작해 보세요."; wrap.appendChild(p); return;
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
  function stopBreathing() {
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
    $("startText").textContent = "집중 시작";
    $("startIcon").textContent = "▶";
    $("subjectSelect").disabled = false;
  }
  function resetTimer() {
    if (breathingStartedAt !== null || breathingPaused) stopBreathing();
    if (timerInterval !== null) { tick(); stopClockOnly(); }
    sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0; $("subjectSelect").disabled = false;
    if (mode === "timer") remainingSeconds = selectedMinutes * 60;
    else stopwatchBaseSeconds = 0;
    updateTimerDisplay(); updateStatus("시간을 초기화했어요");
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
    label.textContent = "집중 시간이 끝났어요";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "timer-alarm-stop";
    button.textContent = "알람 끄기";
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
    updateTimerDisplay(); updateStatus("세션 완료! 잘했어요 🎉");
    if (announce) showToast("공부 시간을 과목 기록에 저장했어요.");
  }
  function tick() {
    if (endAt !== null && mode === "timer") remainingSeconds = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    trackElapsed();
    updateTimerDisplay();
    if (mode === "timer" && endAt !== null && remainingSeconds <= 0) completeSession(true);
  }
  function startActualTimer() {
    stopBreathing();
    if (!sessionActive) { sessionActive = true; sessionSubjectId = selectedSubjectId; lastTrackedElapsed = currentElapsedSeconds(); sessionLedger = []; }
    else lastTrackedElapsed = currentElapsedSeconds();
    if (mode === "timer") {
      if (remainingSeconds <= 0) remainingSeconds = selectedMinutes * 60;
      endAt = Date.now() + remainingSeconds * 1000;
    } else stopwatchStartedAt = Date.now();
    $("startText").textContent = "일시정지"; $("startIcon").textContent = "Ⅱ";
    $("subjectSelect").disabled = false;
    updateStatus(`${state.subjects.find(s => s.id === sessionSubjectId)?.name || "과목"} 공부 중이에요`);
    timerInterval = setInterval(tick, 250);
    startProgressAnimation();
    if (!soundOn) startSound();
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
    $("breathMessage").textContent = `${cycle + 1} / 3 · ${inhale ? "천천히 4초 동안 숨을 들이마셔 보세요." : "부드럽게 6초 동안 숨을 내쉬어 보세요."}`;
    document.title = `${phaseRemaining}초 · ${inhale ? "들이마시기" : "내쉬기"} · still.`;
  }
  function startBreathingMode() {
    if (mode !== "timer" || timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) return;
    if (selectedMinutes <= 0) { showToast("먼저 시간 추가 버튼으로 집중 시간을 선택해 주세요."); return; }
    breathingElapsedMs = 0;
    breathingPaused = false;
    breathingStartedAt = Date.now();
    $("moonStage").classList.add("breathing-active");
    $("breathMessage").hidden = false;
    $("timerDisplay").classList.add("breathing-countdown");
    $("startText").textContent = "심호흡 건너뛰기";
    $("startIcon").textContent = "↠";
    updateBreathing();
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
    if (mode === "timer" && selectedMinutes <= 0) { showToast("먼저 시간 추가 버튼으로 집중 시간을 선택해 주세요."); return; }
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
      updateTimerDisplay(); updateStatus("세션을 종료했어요"); showToast("30초 이하의 기록은 저장하지 않았어요."); return;
    }
    trackElapsed(); stopClockOnly(); stopSound();
    state.sessions = (state.sessions || 0) + 1; saveState(); updateStats();
    sessionActive = false; sessionSubjectId = null; lastTrackedElapsed = 0; sessionLedger = [];
    if (mode === "timer") remainingSeconds = selectedMinutes * 60; else stopwatchBaseSeconds = 0;
    updateTimerDisplay(); updateStatus("세션을 기록했어요"); showToast("공부 시간을 저장했어요. 잘했어요!");
  }
  function setMode(nextMode) {
    if (breathingStartedAt !== null || breathingPaused) { showToast("심호흡을 마치거나 건너뛴 뒤 모드를 바꿔 주세요."); return; }
    if (timerInterval !== null) { showToast("모드를 바꾸려면 먼저 일시정지해 주세요."); return; }
    if (sessionActive) { showToast("진행 중인 세션을 먼저 종료하거나 초기화해 주세요."); return; }
    mode = nextMode;
    $("timerModeBtn").classList.toggle("active", mode === "timer");
    $("stopwatchModeBtn").classList.toggle("active", mode === "stopwatch");
    $("timerModeBtn").setAttribute("aria-pressed", String(mode === "timer"));
    $("stopwatchModeBtn").setAttribute("aria-pressed", String(mode === "stopwatch"));
    $("durationRow").hidden = mode !== "timer";
    $("durationTotal").hidden = mode !== "timer";
    $("sessionLabel").textContent = translateText(mode === "timer" ? "집중 세션" : "스톱워치");
    $("modeHint").textContent = translateText(mode === "timer" ? "타이머가 끝나면 선택한 과목에 집중 시간이 기록돼요." : "스톱워치는 종료 버튼을 눌러 기록을 마무리해요. 공부 시간은 진행 중에도 누적돼요.");
    $("startText").textContent = translateText(mode === "timer" ? "집중 시작" : "스톱워치 시작");
    $("resetBtn").setAttribute("aria-label", translateText(mode === "timer" ? "타이머 초기화" : "스톱워치 초기화"));
    resetTimer(); updateStatus(mode === "timer" ? "집중할 준비가 됐어요" : "스톱워치 준비 완료");
  }
  function makeNoiseBuffer(ctx, seconds = 8, color = "white") {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let brown = 0, pink0 = 0, pink1 = 0, pink2 = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      brown = (brown + 0.018 * w) / 1.018;
      pink0 = 0.99765 * pink0 + w * 0.0990460;
      pink1 = 0.96300 * pink1 + w * 0.2965164;
      pink2 = 0.57000 * pink2 + w * 1.0526913;
      const pink = (pink0 + pink1 + pink2 + w * 0.1848) * 0.11;
      data[i] = color === "brown" ? brown * 3.2 : color === "pink" ? pink : w * 0.72 + pink * 0.28;
    }
    return buffer;
  }
  function makeLayer(ctx, color, filterType, frequency, q = 0.7, level = 1) {
    const source = ctx.createBufferSource();
    source.buffer = makeNoiseBuffer(ctx, 8, color); source.loop = true;
    const filter = ctx.createBiquadFilter(); filter.type = filterType; filter.frequency.value = frequency; filter.Q.value = q;
    const gain = ctx.createGain(); gain.gain.value = level;
    source.connect(filter); filter.connect(gain);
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
      // Distinct, softly layered ambiences with slow motion to avoid a harsh, static hiss.
      const rainBed = add("pink", "lowpass", 2100, 0.5, 0.60); // rain bed
      const rainDrops = add("white", "bandpass", 3400, 0.8, 0.08); // fine droplets
      const rainLow = add("brown", "lowpass", 420, 0.5, 0.22);
      const planeLow = add("brown", "lowpass", 190, 0.65, 0.90); // cabin/engine rumble
      const planeMid = add("pink", "lowpass", 620, 0.6, 0.26);
      const libAir = add("pink", "lowpass", 1250, 0.5, 0.16); // distant room tone
      const libHigh = add("white", "lowpass", 3600, 0.5, 0.025);
      const whiteWide = add("white", "highpass", 140, 0.5, 0.70);
      // Slow, subtle changes in texture make the loops feel less mechanical.
      const lfo = audioCtx.createOscillator(); const lfoGain = audioCtx.createGain();
      lfo.type = "sine"; lfo.frequency.value = 0.075; lfoGain.gain.value = 0.035;
      lfo.connect(lfoGain); lfoGain.connect(rainDrops.gain.gain); lfo.start();
      sourceNode.sceneLayers = { rainBed, rainDrops, rainLow, planeLow, planeMid, libAir, libHigh, whiteWide };
      sourceNode.lfo = lfo;
    }
    if (audioCtx.state === "suspended") await audioCtx.resume();
  }
  async function startSound() {
    try {
      await ensureAudio();
      const volume = Number($("volumeSlider").value) / 100;
      if (selectedSound === "rain") {
        // Decode once and play from memory; no short streaming chunks or end-of-file restart gap.
        gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.12);
        await loadRainBuffer();
        if (!rainGain || !rainSchedulerTimer) startRainBuffer();
        else rainGain.gain.setTargetAtTime(volume * soundConfig.rain.gain, audioCtx.currentTime, 0.2);
        soundOn = true; updateSoundUi();
        return;
      }
      if (rainGain) rainGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.12);
      if (rainGain) { rainGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.12); stopRainBuffer(0.7); }
      const layers = sourceNode.sceneLayers;
      const scenes = {
        rain: { rainBed: 0.58, rainDrops: 0.13, rainLow: 0.27 },
        airplane: { planeLow: 0.75, planeMid: 0.30 },
        library: { libAir: 0.40, libHigh: 0.055 },
        white: { whiteWide: 0.72 }
      };
      const scene = scenes[selectedSound] || scenes.rain;
      Object.entries(layers).forEach(([name, layer]) => {
        layer.gain.gain.setTargetAtTime(scene[name] || 0, audioCtx.currentTime, 0.22);
      });
      gainNode.gain.setTargetAtTime(volume * soundConfig[selectedSound].gain, audioCtx.currentTime, 0.22);
      soundOn = true; updateSoundUi();
    } catch (err) { soundOn = false; updateSoundUi(); showToast(err?.message || "사운드를 재생하지 못했어요. 다시 눌러 주세요."); }
  }
  function stopSound() {
    if (audioCtx && gainNode) gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.16);
    if (rainGain && audioCtx) rainGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.16);
    if (audioCtx && rainGain) stopRainBuffer(0.7);
    soundOn = false; updateSoundUi();
  }
  function applyTheme(theme, notify = false) {
    const chosen = THEMES.includes(theme) ? theme : "sand";
    document.body.dataset.theme = chosen;
    document.querySelectorAll("[data-theme]").forEach(button => { const active = button.dataset.theme === chosen; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
    try { localStorage.setItem(THEME_KEY, chosen); } catch {}
    const colors = { sage: "#17231f", lavender: "#211d2b", ocean: "#14232d", sand: "#2a241c" };
    const moonPalettes = {
      sage:     { light: ["#F1FFF4", "#78F4DF", "#42BFC6"], glow: "#BFFFF4", crater: "#258A88", night: ["#15313A", "#07151E"] },
      lavender: { light: ["#FFFFFF", "#D9CCFF", "#A995F0"], glow: "#F1EAFF", crater: "#776B98", night: ["#302943", "#120F20"] },
      ocean:    { light: ["#FAFEFF", "#B9F0FA", "#70CFE6"], glow: "#D9FAFF", crater: "#397D91", night: ["#183541", "#071720"] },
      sand:     { light: ["#FFFEF5", "#F3DDA5", "#D2A45E"], glow: "#FFF2CF", crater: "#9B7848", night: ["#393126", "#19150F"] }
    };
    const palette = moonPalettes[chosen] || moonPalettes.sage;
    const dayStops = document.querySelectorAll("#moonDay stop");
    dayStops.forEach((stop, index) => { if (palette.light[index]) { stop.setAttribute("stop-color", palette.light[index]); stop.style.stopColor = palette.light[index]; } });
    const atmosphereStops = document.querySelectorAll("#moonAtmosphere stop");
    if (atmosphereStops[1]) { atmosphereStops[1].setAttribute("stop-color", palette.glow); atmosphereStops[1].style.stopColor = palette.glow; }
    const nightStops = document.querySelectorAll("#moonNight stop");
    nightStops.forEach((stop, index) => { if (palette.night[index]) { stop.setAttribute("stop-color", palette.night[index]); stop.style.stopColor = palette.night[index]; } });
    document.querySelectorAll('.moon-phase-svg circle[stroke="#B4FFF7"]').forEach(circle => circle.setAttribute("stroke", palette.glow));
    document.querySelectorAll('.moon-phase-svg circle[fill="#D5FFFF"], .moon-phase-svg circle[fill="#D5FFFF"]').forEach(circle => circle.setAttribute("fill", palette.glow));
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute("content", colors[chosen] || colors.sage);
    if (notify) showToast("테마를 변경했어요.");
  }
  function chooseSound(sound) {
    selectedSound = sound;
    document.querySelectorAll(".sound-card").forEach(card => card.classList.toggle("selected", card.dataset.sound === sound));
    $("selectedSoundTitle").textContent = soundNames[sound];
    if (soundOn) startSound(); else showToast(`${soundNames[sound]} 선택됨`);
  }
  function addSubject(name) {
    const clean = name.trim();
    if (!clean) { showToast("과목 이름을 입력해 주세요."); return; }
    if (state.subjects.some(subject => subject.name.toLocaleLowerCase() === clean.toLocaleLowerCase())) { showToast("이미 있는 과목이에요."); return; }
    const subject = { id: `subject-${Date.now()}-${Math.random().toString(36).slice(2,7)}`, name: clean };
    state.subjects.push(subject); selectedSubjectId = subject.id; saveState(); renderSubjectSelect(); updateStats();
    $("subjectNameInput").value = ""; $("subjectForm").hidden = true; $("addSubjectBtn").setAttribute("aria-expanded", "false"); showToast(`${clean} 과목을 추가했어요.`);
  }

  const idleBreathingTips = [
    "집중 전 잠깐의 심호흡은 집중력을 최대 60%까지 향상시킨다는 연구결과가 있어요.",
    "'집중 시작' 버튼을 꾹 누르면 잠깐의 심호흡이 가능해요.",
    "심호흡하는 도중에 스킵할 수 있어요."
  ];
  let idleTipIndex = 0;
  if (homeCaptionInterval !== null) clearInterval(homeCaptionInterval);
  // Keep the idle home copy visible until the user starts a session.
  $("moonCaption").textContent = idleBreathingTips[idleTipIndex];
  homeCaptionInterval = setInterval(() => {
    if (mode !== "timer" || breathingStartedAt !== null || breathingPaused || sessionActive || timerInterval !== null) return;
    idleTipIndex = (idleTipIndex + 1) % idleBreathingTips.length;
    const caption = $("moonCaption");
    if (homeCaptionFadeTimeout !== null) clearTimeout(homeCaptionFadeTimeout);
    caption.classList.add("is-fading");
    homeCaptionFadeTimeout = setTimeout(() => {
      caption.textContent = idleBreathingTips[idleTipIndex];
      requestAnimationFrame(() => caption.classList.remove("is-fading"));
      homeCaptionFadeTimeout = null;
    }, 250);
  }, 4000);

  const startButton = $("startBtn");
  let holdTimer = null;
  let holdTriggered = false;
  let suppressHoldClick = false;
  startButton.addEventListener("pointerdown", (event) => {
    if (mode !== "timer" || timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    holdTriggered = false;
    holdTimer = setTimeout(() => {
      holdTimer = null;
      holdTriggered = true;
      suppressHoldClick = true;
      startBreathingMode();
    }, 1500);
  });
  function finishStartPress() {
    if (holdTimer !== null) {
      clearTimeout(holdTimer);
      holdTimer = null;
      if (!holdTriggered) {
        suppressHoldClick = true;
        startTimer();
      }
    }
  }
  startButton.addEventListener("pointerup", finishStartPress);
  startButton.addEventListener("pointercancel", () => { if (holdTimer !== null) clearTimeout(holdTimer); holdTimer = null; });
  startButton.addEventListener("lostpointercapture", () => { if (holdTimer !== null) clearTimeout(holdTimer); holdTimer = null; });
  startButton.addEventListener("click", (event) => {
    if (suppressHoldClick) { suppressHoldClick = false; event.preventDefault(); return; }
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
        $("breathMessage").textContent = "심호흡이 일시정지됐어요. 네모 버튼을 다시 누르면 이어서 진행해요.";
        updateStatus("심호흡을 일시정지했어요");
      } else {
        breathingPaused = false;
        breathingStartedAt = Date.now();
        breathingInterval = setInterval(updateBreathing, 100);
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
    return hours ? `${hours}${translateText("시간")}${mins ? ` ${mins}${translateText("분")}` : ""}` : `${mins}${translateText("분")}`;
  }
  function updateDurationTotal() {
    const el = $("durationTotal");
    if (el) el.textContent = `${translateText("선택한 시간")} · ${formatDurationLabel(selectedMinutes)}`;
  }
  function selectDuration(minutes, label) {
    if (timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) { showToast("시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요."); return; }
    selectedMinutes = Number(minutes);
    selectedPresetLabel = label || formatDurationLabel(selectedMinutes);
    remainingSeconds = selectedMinutes * 60;
    updateDurationTotal(); updateTimerDisplay(); updateStatus(`${selectedPresetLabel} 집중 세션`);
    document.querySelectorAll("[data-preset-minutes], [data-custom-preset]").forEach(button => button.classList.toggle("active", button.dataset.presetMinutes === String(selectedMinutes) || button.dataset.customPreset === String(selectedMinutes) && button.dataset.presetName === selectedPresetLabel));
  }
  function renderCustomPresets() {
    const row = $("customPresetRow");
    if (!row) return;
    row.replaceChildren();
    customPresets.forEach((preset, index) => {
      const item = document.createElement("div");
      item.className = "duration-preset-item";
      const button = document.createElement("button");
      button.type = "button"; button.className = "duration-btn";
      button.dataset.customPreset = String(preset.minutes); button.dataset.presetName = preset.name;
      const durationLabel = formatDurationLabel(Number(preset.minutes));
      button.textContent = preset.name === `${preset.minutes}분` ? durationLabel : `${preset.name} · ${durationLabel}`;
      let holdTimer = null;
      let holdTriggered = false;
      const cancelHold = () => {
        if (holdTimer !== null) { clearTimeout(holdTimer); holdTimer = null; }
      };
      const deletePreset = () => {
        const removed = customPresets[index];
        if (!removed) return;
        if (!window.confirm(`'${removed.name}' 시간 버튼을 삭제할까요?`)) return;
        customPresets.splice(index, 1);
        try { localStorage.setItem(PRESET_KEY, JSON.stringify(customPresets)); } catch {}
        const sessionRunning = timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused;
        if (!sessionRunning && selectedPresetLabel === removed.name && selectedMinutes === Number(removed.minutes)) {
          selectedMinutes = 0; selectedPresetLabel = ""; remainingSeconds = 0;
          updateDurationTotal(); updateTimerDisplay(); updateStatus("집중할 준비가 됐어요");
        }
        renderCustomPresets();
        showToast("시간 버튼을 삭제했어요.");
      };
      button.addEventListener("pointerdown", () => {
        holdTriggered = false;
        cancelHold();
        holdTimer = setTimeout(() => {
          holdTimer = null;
          holdTriggered = true;
          deletePreset();
        }, 1500);
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach(type => button.addEventListener(type, cancelHold));
      button.addEventListener("contextmenu", event => event.preventDefault());
      button.addEventListener("click", event => {
        if (holdTriggered) { event.preventDefault(); event.stopPropagation(); holdTriggered = false; return; }
        selectDuration(Number(preset.minutes), preset.name);
      });
      item.append(button);
      row.appendChild(item);
    });
  }
  $("durationRow").addEventListener("click", event => {
    const add = event.target.closest("#addDurationPresetBtn");
    if (add) { $("customDurationForm").hidden = !$("customDurationForm").hidden; return; }
    const btn = event.target.closest("[data-preset-minutes]");
    if (btn) selectDuration(Number(btn.dataset.presetMinutes), formatDurationLabel(Number(btn.dataset.presetMinutes)));
  });
  $("customDurationForm").addEventListener("submit", event => {
    event.preventDefault();
    const enteredName = $("presetNameInput").value.trim();
    const minutes = Number($("presetMinutesInput").value);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) { showToast("1~600분 사이의 시간을 입력해 주세요."); return; }
    const name = enteredName || `${minutes}분`;
    const existing = customPresets.findIndex(p => p.name === name);
    const preset = { name, minutes };
    if (existing >= 0) customPresets[existing] = preset; else customPresets.push(preset);
    try { localStorage.setItem(PRESET_KEY, JSON.stringify(customPresets)); } catch {}
    renderCustomPresets(); selectDuration(minutes, name);
    $("presetNameInput").value = ""; $("presetMinutesInput").value = ""; $("customDurationForm").hidden = true;
  });
  renderCustomPresets();
  $("clearDurationBtn")?.addEventListener("click", () => {
    if (timerInterval !== null || sessionActive || breathingStartedAt !== null || breathingPaused) { showToast("시간을 바꾸려면 현재 세션을 먼저 초기화해 주세요."); return; }
    selectedMinutes = 0; selectedPresetLabel = ""; remainingSeconds = 0;
    updateDurationTotal(); updateTimerDisplay(); updateStatus("집중할 준비가 됐어요");
  });
  updateDurationTotal();
  document.querySelectorAll(".sound-card").forEach(card => card.addEventListener("click", () => chooseSound(card.dataset.sound)));
  $("soundToggleBtn").addEventListener("click", () => soundOn ? stopSound() : startSound());
  document.querySelectorAll("[data-theme]").forEach(button => button.addEventListener("click", () => applyTheme(button.dataset.theme, true)));
  $("volumeSlider").addEventListener("input", () => {
    const volume = Number($("volumeSlider").value); $("volumeValue").textContent = `${volume}%`;
    if (selectedSound === "rain" && soundOn && rainGain && audioCtx) { rainGain.gain.setTargetAtTime((volume / 100) * soundConfig.rain.gain, audioCtx.currentTime, 0.08); }
    else if (audioCtx && gainNode && soundOn) { const cfg = soundConfig[selectedSound]; gainNode.gain.setTargetAtTime((volume / 100) * cfg.gain, audioCtx.currentTime, 0.08); }
  });
  $("addSubjectBtn").addEventListener("click", () => {
    const form = $("subjectForm");
    form.hidden = !form.hidden;
    $("addSubjectBtn").setAttribute("aria-expanded", String(!form.hidden));
    if (!form.hidden) $("subjectNameInput").focus();
  });
  $("subjectForm").addEventListener("submit", event => { event.preventDefault(); addSubject($("subjectNameInput").value); });
  $("subjectSelect").addEventListener("change", event => { selectedSubjectId = event.target.value; renderSubjectSelect(); });
  $("premiumBtn").addEventListener("click", () => $("premiumDialog").showModal());
  $("closePremiumBtn").addEventListener("click", () => $("premiumDialog").close());
  $("premiumOkayBtn").addEventListener("click", () => $("premiumDialog").close());
  $("clearDataBtn").addEventListener("click", () => {
    if (confirm("이 기기에 저장된 집중 기록과 과목을 모두 초기화할까요?")) {
      state = defaultState(); selectedSubjectId = state.subjects[0].id; sessionActive = false; sessionSubjectId = null;
      stopClockOnly(); $("subjectSelect").disabled = false; stopSound(); remainingSeconds = selectedMinutes * 60; stopwatchBaseSeconds = 0;
      saveState(); renderSubjectSelect(); updateStats(); updateTimerDisplay(); showToast("기록과 과목을 초기화했어요.");
    }
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && timerInterval !== null) tick(); });
  window.addEventListener("pagehide", () => { if (audioCtx && audioCtx.state === "running") audioCtx.suspend().catch(() => {}); });
  const savedLanguage = (()=>{try{return localStorage.getItem(LANGUAGE_KEY)||"ko"}catch{return "ko"}})();
  document.querySelectorAll(".language-option").forEach(button=>button.addEventListener("click",()=>applyLanguage(button.dataset.language)));
  applyLanguage(savedLanguage, false);
  renderSubjectSelect(); applyTheme(savedTheme || "sand"); updateStats(); updateTimerDisplay(); updateStatus("집중할 준비가 됐어요"); updateSoundUi();
})();


// v51 bottom floating navigation
(() => {
  const nav = document.querySelector('.floating-nav');
  if (!nav) return;
  const buttons = [...nav.querySelectorAll('[data-target]')];
  const screens = [...document.querySelectorAll('.app-screen[data-screen]')];
  function showScreen(target) {
    screens.forEach(screen => {
      const active = screen.dataset.screen === target;
      screen.classList.toggle('active', active);
      screen.setAttribute('aria-hidden', String(!active));
    });
    buttons.forEach(button => {
      const active = button.dataset.target === target;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  buttons.forEach(button => button.addEventListener('click', () => showScreen(button.dataset.target)));
  showScreen('focus');
})();
