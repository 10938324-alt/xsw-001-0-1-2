export const seedVillagers = [
  {
    id: 'v-chen',
    name: '陈大姐',
    village: '柳湾村',
    phone: '138-1024-5621',
    successCount: 12
  },
  {
    id: 'v-li',
    name: '李师傅',
    village: '石桥村',
    phone: '136-7751-2409',
    successCount: 9
  },
  {
    id: 'v-wang',
    name: '王婶',
    village: '荷塘村',
    phone: '139-3320-6678',
    successCount: 7
  },
  {
    id: 'v-zhao',
    name: '赵叔',
    village: '青禾村',
    phone: '137-8812-3388',
    successCount: 5
  }
]

export const seedItems = [
  {
    id: 'item-hoe',
    ownerId: 'v-li',
    name: '九成新锄头两把',
    category: '农具',
    condition: '较新',
    exchangeType: '物物交换',
    expected: '想换一个喷壶或几斤菜籽',
    contact: '李师傅 136-7751-2409',
    village: '石桥村',
    status: '可交换',
    description: '春耕时多买了两把，木柄结实，铁头无松动。',
    photo:
      'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-05-28'
  },
  {
    id: 'item-chair',
    ownerId: 'v-chen',
    name: '老榆木靠背椅',
    category: '家具',
    condition: '有磨损',
    exchangeType: '现金',
    expected: '80元，可小刀',
    contact: '陈大姐 138-1024-5621',
    village: '柳湾村',
    status: '可交换',
    description: '家里腾屋子，椅面稳当，有几处旧漆痕迹。',
    photo:
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-06-01'
  },
  {
    id: 'item-kettle',
    ownerId: 'v-wang',
    name: '小电热水壶',
    category: '电器',
    condition: '较新',
    exchangeType: '免费赠送',
    expected: '自取即可',
    contact: '王婶 139-3320-6678',
    village: '荷塘村',
    status: '已换出',
    description: '容量1.5L，烧水正常，适合临时屋或摊位用。',
    photo:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-05-21'
  },
  {
    id: 'item-toy',
    ownerId: 'v-zhao',
    name: '儿童木头积木一箱',
    category: '其他',
    condition: '较新',
    exchangeType: '物物交换',
    expected: '换儿童绘本或铅笔',
    contact: '赵叔 137-8812-3388',
    village: '青禾村',
    status: '可交换',
    description: '孩子长大不用了，块数齐，箱子边角有一点磕碰。',
    photo:
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-06-04'
  }
]

export const seedIntents = [
  {
    id: 'intent-1',
    itemId: 'item-hoe',
    fromVillagerId: 'v-wang',
    content: '我想用一个闲置的不锈钢喷壶换你的锄头，喷壶九成新，只用过几次。',
    createdAt: '2026-06-10'
  },
  {
    id: 'intent-2',
    itemId: 'item-chair',
    fromVillagerId: 'v-zhao',
    content: '60块钱我要了，周末有空去取，您看行吗？',
    createdAt: '2026-06-08'
  }
]

export const seedReviews = [
  {
    id: 'r-1',
    itemId: 'item-kettle',
    fromVillagerId: 'v-chen',
    toVillagerId: 'v-wang',
    rating: 5,
    content: '东西干净，王婶说话也实在。',
    createdAt: '2026-05-22'
  },
  {
    id: 'r-2',
    itemId: 'item-chair',
    fromVillagerId: 'v-wang',
    toVillagerId: 'v-chen',
    rating: 4,
    content: '椅子结实，取货方便。',
    createdAt: '2026-06-03'
  },
  {
    id: 'r-3',
    itemId: 'item-hoe',
    fromVillagerId: 'v-zhao',
    toVillagerId: 'v-li',
    rating: 5,
    content: '李师傅讲得清楚，农具保养得好。',
    createdAt: '2026-06-02'
  }
]
