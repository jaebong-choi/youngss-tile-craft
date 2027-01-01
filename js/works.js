/* 의뢰 목록, 연장 가게 */
'use strict';
const WORKS = [
  { id: 'table', city: '영쓰네 집', name: '현관 타일 탁자', ask: '소나무 탁자 위에 파란 덩굴 타일을 깔아 볼까요? 우리 집 첫 작품이에요.', d: { cols: 6, rows: 6, pat: 'arab', border: 'vine', pal: 'cobalt' }, base: 0, scene: ['table'], pay: 50, fact: '아줄레주라는 말은 ‘매끈하게 다듬은 작은 돌’을 뜻하는 아랍어에서 왔어요.' },
  { id: 'sardine', city: '리스본', name: '정어리 식당 간판', ask: '축제 전까지 정어리 간판이 필요해요. 낡은 타일부터 떼어 주세요!', d: { cols: 4, rows: 3, mural: 'sardine' }, base: 1, old: 1, scene: ['street', { wall: '#ffe2c9', trim: '#2456b5', door: '#b3432f', awning: 1, fit: [372, 214, 460, 346] }], pay: 55, fact: '리스본에서는 해마다 6월 성 안토니오 축제가 열리면 골목마다 정어리를 구워요.' },
  { id: 'alfama', city: '리스본', name: '알파마 골목집 외벽', ask: '할머니가 쓰시던 벽이에요. 둥근 꽃무늬를 되살려 주세요.', d: { cols: 6, rows: 6, pat: 'wheel', pal: 'poly' }, base: 1, old: 1, scene: ['street', {}], pay: 70, fact: '타일 한 장에는 무늬가 4분의 1만 있어요. 네 장을 돌려 붙여야 둥근 꽃이 피어요.' },
  { id: 'tram', city: '리스본', name: '28번 트램 정류장', ask: '정류장 벽에 노란 트램을 그려 넣고 싶어요.', d: { cols: 5, rows: 4, mural: 'tram' }, base: 1, old: 1, scene: ['street', { wall: '#dcebf7', trim: '#2456b5', door: '#e09a1e' }], pay: 75, fact: '28번 트램은 알파마와 그라사의 좁은 언덕길을 오르내려요.' },
  { id: 'belem', city: '리스본', name: '벨렝탑 그림 벽', ask: '강가에 서 있는 흰 탑을 푸른 그림으로 남겨 주세요.', d: { cols: 4, rows: 5, mural: 'belem' }, base: 1, scene: ['hall', { w1: '#cfe0f0', w2: '#edf4fa', arch: '#ffffff' }], pay: 80, fact: '벨렝탑은 16세기에 테주강 어귀를 지키려고 세운 탑이에요.' },
  { id: 'sintra', city: '신트라', name: '왕궁의 별 무늬 방', ask: '별과 별이 맞물리는 무늬예요. 파랑과 초록을 번갈아 놓아 주세요.', d: { cols: 6, rows: 6, pat: 'star', border: 'rope', pal: 'poly' }, base: 1, old: 1, scene: ['hall', {}], pay: 90, fact: '신트라 왕궁에는 15~16세기에 만든 무어 양식 타일이 지금도 남아 있어요.' },
  { id: 'diamond', city: '신트라', name: '눈속임 다이아몬드 벽', ask: '빛이 왼쪽 위에서 오는 것처럼 보여서, 평평한데도 볼록해 보이는 벽이에요.', d: { cols: 7, rows: 5, pat: 'diamond', border: 'rope', pal: 'brick' }, base: 1, old: 1, scene: ['hall', { w1: '#efc9b3', w2: '#fbe9dc' }], pay: 95, fact: '밝은 면과 어두운 면을 나눠 칠해서 평평한 타일이 튀어나와 보이게 한 눈속임 무늬예요.' },
  { id: 'rooster', city: '포르투와 북쪽', name: '바르셀루스의 수탉', ask: '행운을 부르는 수탉을 가게 문 옆에 붙여 주세요.', d: { cols: 4, rows: 5, mural: 'rooster' }, base: 1, old: 1, scene: ['street', { wall: '#fff0b8', trim: '#cf4436', door: '#2456b5' }], pay: 90, fact: '바르셀루스의 수탉은 누명을 쓴 순례자를 구했다는 전설의 주인공이에요.' },
  { id: 'douro', city: '포르투와 북쪽', name: '포르투 다리와 라벨루 배', ask: '와인 통을 실은 돛단배와 다리를 한 폭에 담아 주세요.', d: { cols: 6, rows: 4, mural: 'douro' }, base: 1, old: 1, scene: ['garden'], pay: 100, fact: '라벨루는 도루 계곡에서 포르투까지 포트와인 통을 나르던 배예요.' },
  { id: 'aveiro', city: '아베이루', name: '아르누보 백합 정원', ask: '꽃 타일과 줄기 타일을 이어서 백합을 피워 주세요.', d: { cols: 7, rows: 4, pat: 'lily', pal: 'olive' }, base: 1, old: 1, scene: ['garden'], pay: 100, fact: '아베이루에는 20세기 초에 지은 아르누보 건물과 꽃무늬 타일이 많이 남아 있어요.' },
  { id: 'tapete', city: '아베이루', name: '융단 무늬 벤치', ask: '벽 전체를 융단처럼 빈틈없이 덮어 주세요.', d: { cols: 8, rows: 4, pat: 'tapete', pal: 'poly' }, base: 1, old: 1, scene: ['garden'], pay: 120, fact: '이렇게 벽을 융단처럼 덮는 17세기 무늬를 ‘타페트’, 곧 융단이라고 불러요.' },
  { id: 'barcelona', city: '유럽 여행', name: '바르셀로나 도롱뇽', ask: '공원 벤치 뒤에 조각 타일 도롱뇽을 붙여 주세요.', d: { cols: 5, rows: 4, mosaic: 'drac' }, base: 1, scene: ['garden'], pay: 110, fact: '깨진 타일 조각을 붙이는 방법을 트렌카디스라고 해요. 바르셀로나 구엘 공원의 도롱뇽이 이렇게 태어났어요.' },
  { id: 'eiffel', city: '유럽 여행', name: '파리 에펠탑', ask: '빵집 벽에 에펠탑을 푸른 타일로 세워 주세요.', d: { cols: 4, rows: 5, mural: 'eiffel' }, base: 1, old: 1, scene: ['street', { wall: '#f3e9da', trim: '#7d93ad', door: '#2456b5', ground: 1, awning: 1, fit: [386, 214, 430, 346] }], pay: 75, fact: '에펠탑은 1889년 파리 만국박람회에 맞춰 세운 철탑이에요.' },
  { id: 'santorini', city: '유럽 여행', name: '산토리니 파란 지붕', ask: '절벽 위 하얀 마을과 파란 지붕을 담아 주세요.', d: { cols: 5, rows: 4, mural: 'santorini' }, base: 1, old: 1, scene: ['street', { wall: '#ffffff', trim: '#2f62b8', door: '#2456b5', ground: 1 }], pay: 85, fact: '산토리니의 마을은 화산 절벽 위에 있어요. 하얀 석회 칠은 뜨거운 여름 햇볕을 튕겨 내요.' },
  { id: 'bigben', city: '유럽 여행', name: '런던 빅벤', ask: '시계탑과 빨간 이층버스를 함께 담아 주세요.', d: { cols: 4, rows: 5, mural: 'bigben' }, base: 1, old: 1, scene: ['street', { wall: '#c9805f', trim: '#f4ede0', door: '#b3261e', ground: 1 }], pay: 80, fact: '빅벤은 원래 탑 이름이 아니라, 탑 안에 걸린 큰 종의 별명이에요.' },
  { id: 'sevilla', city: '유럽 여행', name: '세비야 대성당과 히랄다', ask: '네모나게 다듬은 오렌지 나무까지 꼭 그려 주세요.', d: { cols: 5, rows: 5, mural: 'sevilla' }, base: 1, old: 1, scene: ['hall', { w1: '#f3c27a', w2: '#fdeccb', arch: '#fffaf0' }], pay: 95, fact: '히랄다 탑은 12세기 이슬람 사원의 첨탑이었고, 지금은 세비야 대성당의 종탑이에요.' },
  { id: 'naranja', city: '유럽 여행', name: '세비야 오렌지 안뜰', ask: '오렌지 나무와 오렌지 꽃을 번갈아 심어 주세요.', d: { cols: 7, rows: 4, pat: 'orange', pal: 'poly' }, base: 1, old: 1, scene: ['garden'], pay: 90, fact: '세비야 대성당 안에는 줄지어 심은 오렌지 나무로 이름난 오렌지 안뜰이 있어요.' },
  { id: 'malta', city: '유럽 여행', name: '몰타 국기와 루추 배', ask: '항구 벽에 몰타 국기와 눈 달린 배를 그려 주세요.', d: { cols: 5, rows: 4, mural: 'malta' }, base: 1, old: 1, scene: ['street', { wall: '#f4dfae', trim: '#cf4436', door: '#1f7a8c', ground: 1 }], pay: 85, fact: '몰타 국기의 십자가는 1942년 영국 왕이 섬 사람들에게 준 조지 십자 훈장이에요.' },
  { id: 'seoul', city: '세계 여행', name: '서울 경복궁', ask: '해와 달, 다섯 봉우리 아래 근정전을 세워 주세요.', d: { cols: 6, rows: 4, mural: 'seoul' }, base: 1, old: 1, scene: ['hanok'], pay: 110, fact: '해와 달과 다섯 봉우리는 임금의 자리 뒤에 두던 그림, 일월오봉도에서 가져왔어요.' },
  { id: 'melbourne', city: '세계 여행', name: '멜버른 트램과 펭귄', ask: '기차역 앞 초록 트램과 꼬마펭귄 행렬이 보고 싶어요. 쌀이도요!', d: { cols: 6, rows: 4, mural: 'melbourne' }, base: 1, old: 1, scene: ['street', { wall: '#a9c7bd', trim: '#2f5f57', door: '#c8502f', ground: 1 }], pay: 105, fact: '멜버른에서 가까운 필립 아일랜드에서는 해 질 무렵 꼬마펭귄들이 줄지어 집으로 돌아와요.' },
  { id: 'istanbul', city: '세계 여행', name: '아야소피아와 카파도키아', ask: '이스탄불 아야소피아 위로 카파도키아 열기구를 띄워 주세요. 쌀이도 태워 주시고요!', d: { cols: 6, rows: 5, mural: 'turkiye' }, base: 1, old: 1, scene: ['hall', { w1: '#bfe0dd', w2: '#e9f6f3', arch: '#ffffff' }], pay: 120, fact: '아야소피아는 이스탄불에, 버섯 바위 골짜기 카파도키아는 튀르키예 한가운데에 있어요. 실제로는 멀지만 타일 위에서는 이웃이에요.' },
  { id: 'dancheong', city: '세계 여행', name: '서울 단청 꽃담', ask: '네 장이 모이면 단청 연꽃이 한 송이씩 피어나요.', d: { cols: 6, rows: 4, pat: 'lotus', pal: 'dan' }, base: 1, old: 1, scene: ['hanok'], pay: 95, fact: '단청은 나무 기둥을 비바람과 벌레에서 지키려고 입힌 색이에요.' },
  { id: 'newyork', city: '세계 여행', name: '뉴욕 항구', ask: '자유의 여신상과 마천루를 한 벽에 부탁해요.', d: { cols: 6, rows: 4, mural: 'newyork' }, base: 1, old: 1, scene: ['hall', { w1: '#d6dde6', w2: '#f2f5f8', arch: '#ffffff' }], pay: 100, fact: '자유의 여신상은 프랑스가 미국에 선물했고, 1886년에 세워졌어요.' },
  { id: 'family', city: '영쓰네 집', name: '우리 가족 초상', ask: '우리 집 벽은 우리 차지예요. 영쓰, 찌니, 쌀이를 타일로 남겨요!', d: { cols: 6, rows: 6, mural: 'family' }, base: 1, scene: ['hall', { w1: '#ffe3a0', w2: '#fff3d3', arch: '#ffffff' }], pay: 150, fact: '공방 식구가 포르투갈을 한 바퀴 돌고 남긴, 세상에 하나뿐인 아줄레주예요.' }
];
const CITIES = ['영쓰네 집', '리스본', '신트라', '포르투와 북쪽', '아베이루', '유럽 여행', '세계 여행'];
const SHOP = [
  { id: 'chisel', tool: 'chisel', name: '단단한 끌', note: '낡은 타일을 한 번에 떼어요', cost: 60 },
  { id: 'trowel', tool: 'trowel', name: '넓은 톱니 흙손', note: '본드를 한 번에 더 넓게 펴요', cost: 50 },
  { id: 'mallet', tool: 'mallet', name: '큰 고무망치', note: '옆 타일까지 함께 눌러요', cost: 80 },
  { id: 'float', tool: 'float', name: '넓은 줄눈 고무판', note: '줄눈을 한 번에 더 넓게 밀어요', cost: 70 },
  { id: 'sponge', tool: 'sponge', name: '왕스펀지', note: '더 넓게 닦고 덜 더러워져요', cost: 90 },
  { id: 'lunch', tool: 'lunch', name: '찌니 도시락', note: '찌니가 타일을 세 번 더 도와줘요', cost: 60 },
  { id: 'colors', tool: 'colors', name: '색 줄눈 다섯 가지', note: '하늘, 남색, 올리브, 벽돌, 겨자', cost: 110 }
];
const GROUTS = [['white', '흰색', '#eeeeea'], ['ivory', '아이보리', '#e9dcc0'], ['gray', '연회색', '#b9bcbd'], ['char', '진회색', '#5b6068'], ['sky', '하늘', '#8fc1e8', 1], ['navy', '남색', '#2f4f8f', 1], ['sage', '올리브', '#8fa66a', 1], ['brick', '벽돌', '#c9704e', 1], ['must', '겨자', '#e0b04a', 1]];
const RANKS = [[0, '견습생'], [3, '초보 타일공'], [12, '타일공'], [24, '숙련 타일공'], [38, '장인'], [54, '명장'], [72, '아줄레주 마에스트라']];
