CREATE DATABASE IF NOT EXISTS `cloth_mall_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `cloth_mall_db`;

-- 用户表 users
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `username` VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
  `password` VARCHAR(255) NOT NULL COMMENT '密码',
  `role` VARCHAR(20) NOT NULL DEFAULT '普通用户' COMMENT '角色：普通用户/管理员',
  `nickname` VARCHAR(50) DEFAULT '' COMMENT '昵称',
  `phone` VARCHAR(20) DEFAULT '' COMMENT '手机号',
  `email` VARCHAR(100) DEFAULT '' COMMENT '邮箱',
  `avatar` VARCHAR(255) DEFAULT '' COMMENT '头像',
  `money` DECIMAL(10,2) DEFAULT 0.00 COMMENT '余额',
  `jf` DECIMAL(10,2) DEFAULT 0.00 COMMENT '积分',
  `sex` VARCHAR(10) DEFAULT '' COMMENT '性别',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 地址表 address
DROP TABLE IF EXISTS `address`;
CREATE TABLE `address` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `userid` INT NOT NULL COMMENT '用户ID',
  `name` VARCHAR(50) NOT NULL COMMENT '收货人',
  `phone` VARCHAR(20) NOT NULL COMMENT '联系电话',
  `address` VARCHAR(255) NOT NULL COMMENT '详细地址',
  `isdefault` TINYINT DEFAULT 0 COMMENT '是否默认：0否1是',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_userid_default` (`userid`, `isdefault`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 购物车表 cart
DROP TABLE IF EXISTS `cart`;
CREATE TABLE `cart` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `userid` INT NOT NULL COMMENT '用户ID',
  `goodid` INT NOT NULL COMMENT '商品ID',
  `goodname` VARCHAR(100) DEFAULT '' COMMENT '商品名称',
  `picture` VARCHAR(255) DEFAULT '' COMMENT '商品图片',
  `price` DECIMAL(10,2) DEFAULT 0.00 COMMENT '单价',
  `buynumber` INT DEFAULT 1 COMMENT '购买数量',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_userid` (`userid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 充值记录表 chargerecord
DROP TABLE IF EXISTS `chargerecord`;
CREATE TABLE `chargerecord` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `userid` INT NOT NULL COMMENT '用户ID',
  `money` DECIMAL(10,2) NOT NULL COMMENT '充值金额',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_userid` (`userid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 在线客服表 chat
DROP TABLE IF EXISTS `chat`;
CREATE TABLE `chat` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `userid` INT NOT NULL COMMENT '用户ID',
  `adminid` INT DEFAULT NULL COMMENT '管理员ID',
  `content` TEXT COMMENT '消息内容',
  `role` VARCHAR(20) DEFAULT '用户' COMMENT '发送者角色',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_userid` (`userid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 服装商品表 fuzhuangshangpin
DROP TABLE IF EXISTS `fuzhuangshangpin`;
CREATE TABLE `fuzhuangshangpin` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `shangpinmingcheng` VARCHAR(100) NOT NULL COMMENT '商品名称',
  `shangpinleixing` VARCHAR(50) DEFAULT '' COMMENT '商品类型/分类',
  `pinpai` VARCHAR(50) DEFAULT '' COMMENT '品牌',
  `chicun` VARCHAR(50) DEFAULT '' COMMENT '尺寸',
  `yanse` VARCHAR(50) DEFAULT '' COMMENT '颜色',
  `jiage` DECIMAL(10,2) DEFAULT 0.00 COMMENT '价格',
  `yuanjia` DECIMAL(10,2) DEFAULT 0.00 COMMENT '原价',
  `kucun` INT DEFAULT 0 COMMENT '库存',
  `xiaoliang` INT DEFAULT 0 COMMENT '销量',
  `picture` VARCHAR(500) DEFAULT '' COMMENT '商品图片',
  `content` TEXT COMMENT '商品详情描述',
  `onshelves` VARCHAR(10) DEFAULT '已上架' COMMENT '是否上架',
  `thumbsupnum` INT DEFAULT 0 COMMENT '点赞数',
  `crazilynum` INT DEFAULT 0 COMMENT '踩数',
  `clicknum` INT DEFAULT 0 COMMENT '点击量',
  `storeupnum` INT DEFAULT 0 COMMENT '收藏数',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_type` (`shangpinleixing`),
  INDEX `idx_onshelves` (`onshelves`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 服装商品评论表 discussfuzhuangshangpin
DROP TABLE IF EXISTS `discussfuzhuangshangpin`;
CREATE TABLE `discussfuzhuangshangpin` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `refid` INT NOT NULL COMMENT '关联商品ID',
  `userid` INT NOT NULL COMMENT '评论用户ID',
  `nickname` VARCHAR(50) DEFAULT '' COMMENT '用户昵称',
  `avatar` VARCHAR(255) DEFAULT '' COMMENT '用户头像',
  `content` TEXT COMMENT '评论内容',
  `rating` INT DEFAULT 5 COMMENT '评分1-5',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_refid` (`refid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 公告资讯表 news
DROP TABLE IF EXISTS `news`;
CREATE TABLE `news` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `title` VARCHAR(200) NOT NULL COMMENT '标题',
  `introduction` VARCHAR(500) DEFAULT '' COMMENT '简介',
  `typename` VARCHAR(50) DEFAULT '' COMMENT '分类名称',
  `picture` VARCHAR(255) DEFAULT '' COMMENT '封面图片',
  `content` TEXT COMMENT '内容',
  `clicknum` INT DEFAULT 0 COMMENT '点击量',
  `thumbsupnum` INT DEFAULT 0 COMMENT '点赞数',
  `storeupnum` INT DEFAULT 0 COMMENT '收藏数',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 收藏表 storeup
DROP TABLE IF EXISTS `storeup`;
CREATE TABLE `storeup` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `userid` INT NOT NULL COMMENT '用户ID',
  `refid` INT NOT NULL COMMENT '关联ID',
  `tablename` VARCHAR(50) DEFAULT '' COMMENT '关联表名',
  `name` VARCHAR(100) DEFAULT '' COMMENT '名称',
  `picture` VARCHAR(255) DEFAULT '' COMMENT '图片',
  `type` VARCHAR(20) DEFAULT '收藏' COMMENT '类型',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_userid` (`userid`),
  INDEX `idx_refid` (`refid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 订单表 orders
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `orderid` VARCHAR(50) NOT NULL COMMENT '订单编号',
  `userid` INT NOT NULL COMMENT '用户ID',
  `goodid` INT DEFAULT NULL COMMENT '商品ID',
  `goodname` VARCHAR(100) DEFAULT '' COMMENT '商品名称',
  `picture` VARCHAR(255) DEFAULT '' COMMENT '商品图片',
  `price` DECIMAL(10,2) DEFAULT 0.00 COMMENT '单价',
  `buynumber` INT DEFAULT 1 COMMENT '购买数量',
  `total` DECIMAL(10,2) DEFAULT 0.00 COMMENT '总价',
  `address` VARCHAR(255) DEFAULT '' COMMENT '收货地址',
  `phone` VARCHAR(20) DEFAULT '' COMMENT '联系电话',
  `consignee` VARCHAR(50) DEFAULT '' COMMENT '收货人',
  `status` VARCHAR(20) DEFAULT '待付款' COMMENT '订单状态',
  `type` INT DEFAULT 1 COMMENT '支付类型：1余额2积分',
  `remark` VARCHAR(255) DEFAULT '' COMMENT '备注',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_userid` (`userid`),
  INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 资讯分类表 newstype
DROP TABLE IF EXISTS `newstype`;
CREATE TABLE `newstype` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `typename` VARCHAR(50) NOT NULL COMMENT '分类名称'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 商品分类表 classify
DROP TABLE IF EXISTS `classify`;
CREATE TABLE `classify` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `typename` VARCHAR(50) NOT NULL COMMENT '分类名称',
  `picture` VARCHAR(255) DEFAULT '' COMMENT '分类图标'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========== 初始数据 ==========

-- 管理员账号 admin/admin
INSERT INTO `users` (`username`, `password`, `role`, `nickname`, `phone`) VALUES
('admin', '$2a$10$kMjKd63Te5wkpv4h6MwfXO5K4vJe9n1KEIlHhk2fTceIIhD3WX8Xa', '管理员', '系统管理员', '13800000000'),
('user1', '$2a$10$kMjKd63Te5wkpv4h6MwfXO5K4vJe9n1KEIlHhk2fTceIIhD3WX8Xa', '普通用户', '小明', '13800000001'),
('user2', '$2a$10$kMjKd63Te5wkpv4h6MwfXO5K4vJe9n1KEIlHhk2fTceIIhD3WX8Xa', '普通用户', '小红', '13800000002');

-- 商品分类
INSERT INTO `classify` (`typename`, `picture`) VALUES
('上衣', ''),
('裤子', ''),
('裙子', ''),
('外套', ''),
('鞋子', ''),
('配饰', '');

-- 资讯分类
INSERT INTO `newstype` (`typename`) VALUES
('穿搭推荐'),
('新品上市'),
('促销活动'),
('时尚资讯');

-- 服装商品数据
INSERT INTO `fuzhuangshangpin` (`shangpinmingcheng`, `shangpinleixing`, `pinpai`, `chicun`, `yanse`, `jiage`, `yuanjia`, `kucun`, `xiaoliang`, `picture`, `content`, `onshelves`) VALUES
('简约纯棉T恤', '上衣', '优衣库', 'M/L/XL', '白色/黑色/灰色', 79.00, 129.00, 500, 120, 'http://127.0.0.1:3001/uploads/tshirt.jpg', '经典简约设计，100%纯棉面料，透气舒适，四季百搭。', '已上架'),
('修身牛仔裤', '裤子', 'Levis', '28-36', '深蓝/浅蓝/黑色', 299.00, 459.00, 300, 85, 'http://127.0.0.1:3001/uploads/jeans.jpg', '经典修身版型，弹力牛仔面料，舒适合身，时尚百搭。', '已上架'),
('碎花连衣裙', '裙子', 'ZARA', 'S/M/L', '碎花/纯色', 199.00, 359.00, 200, 65, 'http://127.0.0.1:3001/uploads/dress.jpg', '浪漫碎花设计，轻盈雪纺面料，飘逸灵动，适合约会出游。', '已上架'),
('羊毛大衣', '外套', 'MAX&Co', 'M/L/XL', '驼色/黑色', 899.00, 1599.00, 100, 30, 'http://127.0.0.1:3001/uploads/coat.jpg', '高品质羊毛混纺，挺括有型，保暖性优异，冬季必备。', '已上架'),
('运动休闲鞋', '鞋子', 'Nike', '36-44', '白色/黑色', 499.00, 799.00, 400, 200, 'http://127.0.0.1:3001/uploads/shoes.jpg', '轻便透气，缓震科技，适合日常通勤和轻度运动。', '已上架'),
('真丝围巾', '配饰', 'Hermes', '均码', '多色可选', 159.00, 299.00, 150, 45, 'http://127.0.0.1:3001/uploads/scarf.jpg', '100%桑蚕丝面料，手感柔滑，印花精美，提升穿搭品味。', '已上架'),
('条纹衬衫', '上衣', 'Ralph Lauren', 'S/M/L/XL', '蓝白条纹', 259.00, 399.00, 250, 70, 'http://127.0.0.1:3001/uploads/shirt.jpg', '经典条纹设计，优质纯棉面料，商务休闲两相宜。', '已上架'),
('阔腿裤', '裤子', 'COS', 'S/M/L', '黑色/卡其', 329.00, 499.00, 180, 55, 'http://127.0.0.1:3001/uploads/pants.jpg', '宽松阔腿版型，垂坠感好，显高显瘦，舒适自在。', '已上架'),
('卫衣连帽衫', '上衣', 'Champion', 'M/L/XL/XXL', '灰色/黑色/藏青', 199.00, 329.00, 350, 150, 'http://127.0.0.1:3001/uploads/hoodie.jpg', '加厚抓绒内里，保暖舒适，休闲百搭，秋冬必备。', '已上架'),
('羽绒服', '外套', '波司登', 'M/L/XL/XXL', '黑色/深蓝/红色', 699.00, 1299.00, 200, 80, 'http://127.0.0.1:3001/uploads/puffer.jpg', '90%白鹅绒填充，防风保暖，轻盈不臃肿。', '已上架');

-- 公告资讯
INSERT INTO `news` (`title`, `introduction`, `typename`, `content`, `clicknum`) VALUES
('2026春夏新品发布会', '本季最新服装系列即将上线，敬请期待！', '新品上市', '我们很高兴地宣布，2026春夏系列将于下周正式在小程序商城上线。本季主打自然环保主题，采用可持续面料，设计风格清新自然。新品包括轻薄T恤、碎花裙、休闲裤等多个品类，满足您从日常通勤到周末出游的各种穿搭需求。届时还有首发优惠活动，全场新品8折起，千万不要错过！', 256),
('会员积分兑换活动', '积分达到一定额度可兑换精美礼品', '促销活动', '即日起至月底，凡会员积分满500分可兑换精美袜子礼盒一份，满1000分可兑换品牌帆布包一个，满2000分可兑换限量版联名T恤一件。积分不够？现在消费即可累积积分，每消费1元累积1积分。快来参与吧！', 180),
('秋冬穿搭指南', '教你如何在寒冷季节穿出时尚感', '穿搭推荐', '秋冬季节到来，如何在保暖的同时不失时尚感？本期穿搭指南为你支招：1. 叠穿法则：内搭高领毛衣+外穿大衣，层次感满满；2. 配色技巧：驼色+白色经典组合永不过时；3. 配饰加分：一条质感围巾就能点亮整套搭配。更多穿搭灵感，欢迎在商城浏览我们的推荐搭配。', 320);
