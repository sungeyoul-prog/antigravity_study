/**
 * MoodTune Playlists Database & Matchmaking Engine
 * 8가지 감정(행복, 슬픔, 화남, 피곤, 평온, 신남, 불안, 설렘)별 음악 정보 및 매칭 로직을 제공합니다.
 */

const playlistsData = {
  행복: [
    {
      id: "happy_1",
      title: "햇살 가득한 날의 어쿠스틱 팝",
      description: "따스한 햇볕을 받으며 걷기 좋은 상큼한 포크/어쿠스틱 팝송 모음",
      trackCount: 24,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DXdPec7a64GjU",
      youtubeUrl: "https://www.youtube.com/results?search_query=sunny+acoustic+pop+playlist",
      keywords: ["햇살", "맑음", "아침", "산책", "날씨", "하늘", "바람"]
    },
    {
      id: "happy_2",
      title: "오늘을 빛낼 트렌디 팝 에센셜",
      description: "기분이 좋아지는 세련된 멜로디와 밝고 경쾌한 리듬의 해외 팝",
      trackCount: 35,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX3rxZdUs7avE",
      youtubeUrl: "https://www.youtube.com/results?search_query=happy+trendy+pop+music",
      keywords: ["기분", "세련된", "일상", "커피", "카페", "하루", "오후"]
    },
    {
      id: "happy_3",
      title: "드라이브 필수! 상쾌한 시티팝",
      description: "창문을 내리고 바람을 맞으며 달리는 순간을 위한 감각적인 비트",
      trackCount: 20,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX1439gRj56WD",
      youtubeUrl: "https://www.youtube.com/results?search_query=citypop+drive+playlist",
      keywords: ["드라이브", "차", "여행", "주말", "바다", "도로", "바람"]
    },
    {
      id: "happy_4",
      title: "어깨가 들썩이는 레트로 디스코 팝",
      description: "시대를 초월하여 긍정 에너지를 채워주는 경쾌하고 신나는 복고 사운드",
      trackCount: 28,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX1BzILo1MU9A",
      youtubeUrl: "https://www.youtube.com/results?search_query=retro+disco+funk+playlist",
      keywords: ["댄스", "춤", "친구", "파티", "노래방", "복고", "레트로"]
    },
    {
      id: "happy_5",
      title: "달콤한 디저트 같은 인디 포크",
      description: "듣기만 해도 달달함이 차오르는 가벼운 포크 송 테마",
      trackCount: 18,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
      youtubeUrl: "https://www.youtube.com/results?search_query=cozy+sweet+indie+folk",
      keywords: ["디저트", "달콤", "빵", "카페", "수다", "책", "독서"]
    }
  ],
  슬픔: [
    {
      id: "sad_1",
      title: "차분한 빗소리와 쓸쓸한 피아노 선율",
      description: "눈물 흘리고 싶은 날 마음을 가만히 보듬어주는 서정적인 연주곡",
      trackCount: 30,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
      youtubeUrl: "https://www.youtube.com/results?search_query=sad+rainy+day+piano",
      keywords: ["비", "소나기", "눈물", "빗소리", "피아노", "밤", "쓸쓸"]
    },
    {
      id: "sad_2",
      title: "이별의 아픔을 위로하는 감성 발라드",
      description: "누구나 한 번쯤 겪는 가슴 아픈 감정을 노래한 한국 인디 발라드",
      trackCount: 22,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX7g8K164vWbg",
      youtubeUrl: "https://www.youtube.com/results?search_query=korean+sad+ballad+playlist",
      keywords: ["이별", "사랑", "그리움", "과거", "기억", "추억", "눈물"]
    },
    {
      id: "sad_3",
      title: "혼자 있고 싶은 밤, 센치한 인디",
      description: "어두운 방 안 스탠드를 켜고 가만히 감성에 젖는 인디 팝/록",
      trackCount: 25,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DXdbkmlag2h7b",
      youtubeUrl: "https://www.youtube.com/results?search_query=lonely+night+indie+playlist",
      keywords: ["혼자", "방", "침대", "스탠드", "새벽", "생각", "고민"]
    },
    {
      id: "sad_4",
      title: "마음이 먹먹할 때 듣는 어쿠스틱 멜랑콜리",
      description: "쓸쓸한 보컬과 담백한 기타 소리가 빈 가슴을 채워주는 음악",
      trackCount: 19,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX9T5gaSrpC7n",
      youtubeUrl: "https://www.youtube.com/results?search_query=melancholic+acoustic+songs",
      keywords: ["기타", "쓸쓸", "공허", "우울", "한숨", "후회", "위로"]
    },
    {
      id: "sad_5",
      title: "위로가 필요한 그대를 위한 노래",
      description: "토닥토닥 어깨를 두드려주듯 따스한 가사가 돋보이는 힐링 트랙",
      trackCount: 26,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX76t63uV1W7y",
      youtubeUrl: "https://www.youtube.com/results?search_query=healing+comfort+kpop+playlist",
      keywords: ["위로", "괜찮아", "눈물", "토닥", "응원", "힐링", "상처"]
    }
  ],
  화남: [
    {
      id: "angry_1",
      title: "스트레스를 날리는 시원한 모던 록",
      description: "답답한 가슴을 뻥 뚫어줄 강렬한 기타 리프와 파워풀한 보컬 사운드",
      trackCount: 32,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DXcfZ6jGO93L7",
      youtubeUrl: "https://www.youtube.com/results?search_query=energetic+modern+rock+playlist",
      keywords: ["스트레스", "답답", "록", "분노", "짜증", "기타", "소리"]
    },
    {
      id: "angry_2",
      title: "짜증 폭발할 때 듣는 강렬한 힙합/트랩",
      description: "터프한 베이스와 화려한 랩핑으로 감정을 시원하게 대변하는 비트",
      trackCount: 28,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHR2d",
      youtubeUrl: "https://www.youtube.com/results?search_query=aggressive+hiphop+trap+playlist",
      keywords: ["비트", "랩", "화가나", "답답", "탈출", "힙합", "샤우팅"]
    },
    {
      id: "angry_3",
      title: "메탈 사운드로 하얗게 불태우는 락스피릿",
      description: "체증이 싹 씻겨 내려가는 질주 본능 가득한 메탈 및 하드코어",
      trackCount: 20,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX9qNsUjHex5R",
      youtubeUrl: "https://www.youtube.com/results?search_query=heavy+metal+headbanging",
      keywords: ["폭발", "분노", "짜증", "질주", "스피드", "드럼", "비명"]
    },
    {
      id: "angry_4",
      title: "심장이 쿵쿵 뛰는 일렉트로 하우스 댄스",
      description: "분노 에너지를 댄스 비트에 실어 화끈하게 털어버릴 수 있는 리듬",
      trackCount: 40,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX8a1zKfgJ60i",
      youtubeUrl: "https://www.youtube.com/results?search_query=aggressive+edm+electro+house",
      keywords: ["클럽", "댄스", "EDM", "일렉트로", "뛰어", "비트", "스트레스"]
    },
    {
      id: "angry_5",
      title: "오히려 차분하게, 묵직하고 어두운 다크 팝",
      description: "차갑고 날카로운 분위기의 얼터너티브 다크 팝으로 마인드 컨트롤",
      trackCount: 25,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX1ky1s422CHg",
      youtubeUrl: "https://www.youtube.com/results?search_query=dark+pop+alternative+playlist",
      keywords: ["복수", "차가움", "마인드", "진정", "어둠", "조용", "날카로운"]
    }
  ],
  피곤: [
    {
      id: "tired_1",
      title: "지친 하루의 끝, 깊은 수면을 위한 뉴에이지",
      description: "몸의 긴장을 완화해주고 편안한 꿈나라로 안내해주는 피아노 선율",
      trackCount: 45,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
      youtubeUrl: "https://www.youtube.com/results?search_query=deep+sleep+music+healing+piano",
      keywords: ["잠", "수면", "침대", "밤", "이불", "꿈", "휴식", "피곤"]
    },
    {
      id: "tired_2",
      title: "피로를 스르륵 풀어줄 아로마 테라피 클래식",
      description: "복잡했던 뇌를 쉬게 해주는 바흐, 모차르트 등 편안한 클래식 소품집",
      trackCount: 30,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX8NTLIw6xy6g",
      youtubeUrl: "https://www.youtube.com/results?search_query=relaxing+classical+music+aroma",
      keywords: ["휴식", "힐링", "테라피", "피로", "몸", "스파", "목욕"]
    },
    {
      id: "tired_3",
      title: "몸을 뉘이고 듣는 잔잔한 포크 이지리스닝",
      description: "어쿠스틱 기타와 속삭이는 보컬이 전하는 편안하고 포근한 어쿠스틱",
      trackCount: 24,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4t976srR77v",
      youtubeUrl: "https://www.youtube.com/results?search_query=easy+listening+acoustic+folk",
      keywords: ["침대", "포근", "따뜻", "속삭임", "소파", "쉼", "지친"]
    },
    {
      id: "tired_4",
      title: "마음을 차분히 진정시켜주는 숲속 화이트노이즈",
      description: "새소리, 바람소리 등 자연의 음향과 어우러지는 잔잔한 앰비언트 사운드",
      trackCount: 15,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
      youtubeUrl: "https://www.youtube.com/results?search_query=nature+white+noise+ambient",
      keywords: ["자연", "숲", "빗소리", "새소리", "바람", "바다", "화이트노이즈"]
    },
    {
      id: "tired_5",
      title: "포근하고 말랑말랑한 재즈 발라드",
      description: "달콤하고 부드러운 트럼펫 and 피아노 소리가 몸을 기분 좋게 녹여주는 재즈",
      trackCount: 22,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4wG5Nn8U55A",
      youtubeUrl: "https://www.youtube.com/results?search_query=cozy+jazz+ballad+playlist",
      keywords: ["재즈", "카페", "밤", "와인", "부드러운", "녹는다", "힐링"]
    }
  ],
  평온: [
    {
      id: "calm_1",
      title: "오후를 여유롭게 만드는 빈티지 로파이(Lo-Fi)",
      description: "차 한 잔 마시며 책 읽기 좋은 아날로그 감성의 칠한 로파이 비트",
      trackCount: 50,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn",
      youtubeUrl: "https://www.youtube.com/results?search_query=lofi+hip+hop+radio+cozy",
      keywords: ["공부", "독서", "책", "차", "커피", "카페", "노트북", "평온"]
    },
    {
      id: "calm_2",
      title: "집콕 힐링을 위한 고요한 인디 어쿠스틱",
      description: "조용한 집안을 온기로 가득 채워주는 소박하고 서정적인 인디 곡들",
      trackCount: 28,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DXcBWNDwf5h4C",
      youtubeUrl: "https://www.youtube.com/results?search_query=cozy+home+indie+acoustic",
      keywords: ["집", "집콕", "주말", "오후", "조용한", "차분한", "휴식"]
    },
    {
      id: "calm_3",
      title: "머리를 식혀줄 평온한 피아노 연주곡",
      description: "바쁜 생각의 스위치를 끄고 가만히 감상하는 아름다운 현대 피아노곡",
      trackCount: 35,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
      youtubeUrl: "https://www.youtube.com/results?search_query=calm+peaceful+piano+music",
      keywords: ["머리", "생각", "명상", "피아노", "일요일", "릴랙스", "안정"]
    },
    {
      id: "calm_4",
      title: "나른한 감성의 시네마틱 보사노바",
      description: "따뜻한 남국의 해변 카페에 앉아 있는 듯 여유 넘치는 보사노바 멜로디",
      trackCount: 22,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4VCAI5fT7Ua",
      youtubeUrl: "https://www.youtube.com/results?search_query=bossa+nova+cozy+cafe+music",
      keywords: ["보사노바", "카페", "라떼", "여유", "해변", "여행", "나른한"]
    },
    {
      id: "calm_5",
      title: "아날로그 감성의 어쿠스틱 포크 클래식",
      description: "오래된 음반을 튼 듯 따스한 감성과 편안한 멜로디의 빈티지 포크송",
      trackCount: 27,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DWT37v2L5Dk6j",
      youtubeUrl: "https://www.youtube.com/results?search_query=vintage+folk+cozy+acoustic",
      keywords: ["빈티지", "아날로그", "감성", "옛날", "따스한", "위안", "LP"]
    }
  ],
  신남: [
    {
      id: "excited_1",
      title: "텐션 업! 신나는 에너지 드라이빙",
      description: "듣는 순간 흥이 차오르는 강력한 비트의 드라이브 댄스 팝",
      trackCount: 40,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX76t63uV1W7y",
      youtubeUrl: "https://www.youtube.com/results?search_query=exciting+high+energy+drive",
      keywords: ["드라이브", "여행", "여름", "신나는", "달리자", "차", "고속도로"]
    },
    {
      id: "excited_2",
      title: "내적 댄스를 유발하는 페스티벌 EDM",
      description: "당장이라도 무대로 뛰어들고 싶게 만드는 일렉트로닉 댄스 페스티벌 사운드",
      trackCount: 33,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DXa8teJu8YJ4P",
      youtubeUrl: "https://www.youtube.com/results?search_query=festival+edm+hands+up+mix",
      keywords: ["축제", "페스티벌", "클럽", "EDM", "파티", "내적댄스", "신나"]
    },
    {
      id: "excited_3",
      title: "청량함 폭발하는 K-POP 댄스 하이라이트",
      description: "도파민 충전 완료! 에너제틱하고 경쾌한 대한민국 대표 댄스 아이돌 곡들",
      trackCount: 30,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX83Z20xhhNKo",
      youtubeUrl: "https://www.youtube.com/results?search_query=exciting+kpop+dance+playlist",
      keywords: ["아이돌", "케이팝", "KPOP", "댄스", "청량", "노래방", "여름"]
    },
    {
      id: "excited_4",
      title: "록앤롤! 아드레날린 폭발하는 신나는 인디 록",
      description: "경쾌한 템포와 폭발적인 연주로 심박수를 올리는 에너제틱 인디 밴드 음악",
      trackCount: 26,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX3oM7Y7v7VeZ",
      youtubeUrl: "https://www.youtube.com/results?search_query=exciting+indie+rock+band+playlist",
      keywords: ["밴드", "기타", "드럼", "락", "신나", "아드레날린", "질주"]
    },
    {
      id: "excited_5",
      title: "행복한 주말 아침, 하이텐션 업비트 팝",
      description: "온몸의 세포가 깨어나는 듯한 발랄하고 행복한 멜로디의 팝 뮤직",
      trackCount: 35,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DXdPec7a64GjU",
      youtubeUrl: "https://www.youtube.com/results?search_query=upbeat+happy+morning+pop",
      keywords: ["아침", "주말", "기상", "에너지", "기분좋은", "발랄한", "햇살"]
    }
  ],
  불안: [
    {
      id: "anxious_1",
      title: "불안을 잠재우는 명상 및 마인드풀니스 앰비언트",
      description: "끝없는 생각을 잠재우고 내면에 집중하게 돕는 긴 호흡의 명상 음악",
      trackCount: 20,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX9u7qzRmVusg",
      youtubeUrl: "https://www.youtube.com/results?search_query=anxiety+relief+meditation+music",
      keywords: ["생각", "걱정", "명상", "호흡", "릴랙스", "안정", "치유", "불안"]
    },
    {
      id: "anxious_2",
      title: "마음의 평온을 주는 따뜻한 화이트 노이즈 & ASMR",
      description: "빗소리, 모닥불 타는 소리 등 청각적 편안함을 선물하는 힐링 사운드",
      trackCount: 15,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
      youtubeUrl: "https://www.youtube.com/results?search_query=relaxing+rain+campfire+asmr",
      keywords: ["소리", "빗소리", "모닥불", "백색소음", "화이트노이즈", "긴장", "ASMR"]
    },
    {
      id: "anxious_3",
      title: "복잡함을 지워줄 아주 잔잔한 클래식 피아노",
      description: "마음을 토닥여주는 듯 고요하고 깊이 있는 피아노 선율",
      trackCount: 28,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX8NTLIw6xy6g",
      youtubeUrl: "https://www.youtube.com/results?search_query=calming+piano+music+for+anxiety",
      keywords: ["클래식", "피아노", "고요", "진정", "안도", "휴식", "평온"]
    },
    {
      id: "anxious_4",
      title: "안아주고 싶은 마음을 담은 인디 발라드",
      description: "내 편이 아무도 없는 것 같을 때 기대어 쉴 수 있는 잔잔한 힐링 송",
      trackCount: 22,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX76t63uV1W7y",
      youtubeUrl: "https://www.youtube.com/results?search_query=comfort+korean+indie+songs",
      keywords: ["위로", "기대어", "마음", "상처", "괜찮아", "따뜻함", "다정한"]
    },
    {
      id: "anxious_5",
      title: "긴장을 이완시키는 느린 템포의 Chill 아웃비트",
      description: "느리고 루즈한 다운템포 리듬으로 긴장을 천천히 풀어주는 로파이 칠아웃",
      trackCount: 25,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX8U569Je559u",
      youtubeUrl: "https://www.youtube.com/results?search_query=chillout+ambient+downtempo",
      keywords: ["긴장", "이완", "칠", "칠아웃", "느린", "차분함", "릴랙싱"]
    }
  ],
  설렘: [
    {
      id: "flutter_1",
      title: "두근두근, 풋풋한 사랑 고백 어쿠스틱",
      description: "첫사랑처럼 풋풋하고 설레는 마음을 담은 달달한 포크 듀엣과 팝",
      trackCount: 25,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
      youtubeUrl: "https://www.youtube.com/results?search_query=sweet+korean+love+acoustic",
      keywords: ["고백", "사랑", "첫사랑", "두근", "데이트", "봄", "꽃"]
    },
    {
      id: "flutter_2",
      title: "썸타는 중이라면 들어야 할 로맨틱 알앤비",
      description: "살랑살랑 부드러운 감성을 자극하는 트렌디하고 스위트한 R&B 트랙",
      trackCount: 30,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DXdlx1kycE6P7",
      youtubeUrl: "https://www.youtube.com/results?search_query=romantic+sweet+rnb+playlist",
      keywords: ["썸", "연애", "달콤", "밤공기", "드라이브", "노래", "목소리"]
    },
    {
      id: "flutter_3",
      title: "청춘 로맨스 영화 속의 한 장면처럼",
      description: "듣는 순간 드라마/영화의 설레는 러브테마가 연상되는 청량 보컬 팝",
      trackCount: 28,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX5E95jV9vI2n",
      youtubeUrl: "https://www.youtube.com/results?search_query=kdrama+love+ost+playlist",
      keywords: ["영화", "드라마", "주인공", "청춘", "설렘", "OST", "만남"]
    },
    {
      id: "flutter_4",
      title: "봄바람 스치는 날의 상쾌한 인디 팝",
      description: "싱그러운 봄 향기와 함께 듣고 싶은 살랑이는 미디엄 템포의 인디 음악",
      trackCount: 22,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DXcBWNDwf5h4C",
      youtubeUrl: "https://www.youtube.com/results?search_query=spring+breeze+indie+pop",
      keywords: ["봄", "바람", "봄바람", "벚꽃", "살랑", "햇살", "날씨"]
    },
    {
      id: "flutter_5",
      title: "따뜻한 카페에서 나누는 대화, 달콤한 듀엣",
      description: "너와 나 단둘이 나누는 수줍은 대화 같은 다정한 듀엣송 패키지",
      trackCount: 20,
      spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
      youtubeUrl: "https://www.youtube.com/results?search_query=sweet+acoustic+duet+songs",
      keywords: ["카페", "커피", "대화", "수줍은", "단둘이", "달콤한", "커플"]
    }
  ]
};

/**
 * 선택된 감정과 사용자가 입력한 한 줄 메모 키워드를 분석하여
 * 플레이리스트의 키워드와 매칭도가 높은 플레이리스트들을 최대 5개 반환합니다.
 * 
 * @param {string} emotion - 8가지 중 하나의 감정
 * @param {string} memo - 사용자가 입력한 한 줄 메모
 * @returns {Array} - 매칭 점수로 정렬된 플레이리스트 객체 배열 (최대 5개)
 */
function getPlaylistsForMood(emotion, memo = "") {
  const playlists = playlistsData[emotion];
  if (!playlists) return [];

  // 메모 정규화 (공백 제거, 특수문자 제거, 소문자화 등)
  const normalizedMemo = memo.toLowerCase().replace(/[^a-zA-Z0-9가-힣\s]/g, "");
  
  // 각 플레이리스트별 매칭 점수 계산
  const scoredPlaylists = playlists.map((playlist, idx) => {
    let score = 0;
    
    // 키워드가 메모 텍스트에 포함되어 있는지 확인
    playlist.keywords.forEach(keyword => {
      if (normalizedMemo.includes(keyword.toLowerCase())) {
        score += 10; // 키워드가 포함될 때마다 10점 추가
      }
    });

    return {
      ...playlist,
      score: score,
      originalIndex: idx // 점수가 같을 시 원래 순서 유지를 위한 인덱스
    };
  });

  // 점수가 높은 순으로 정렬 (점수가 같으면 원래 순서대로)
  scoredPlaylists.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.originalIndex - b.originalIndex;
  });

  // 최대 5개 결과만 반환
  return scoredPlaylists.slice(0, 5);
}

// 브라우저에서 전역으로 사용할 수 있게 노출하거나, ES 모듈/CommonJS 지원
if (typeof module !== "undefined" && module.exports) {
  module.exports = { playlistsData, getPlaylistsForMood };
} else {
  window.MoodTunePlaylists = { playlistsData, getPlaylistsForMood };
}
