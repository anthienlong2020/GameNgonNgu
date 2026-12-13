// Trò Chơi Ngôn Ngữ – DỮ LIỆU CHẾ ĐỘ 2 và 5.
// HỘI THOẠI: mỗi dòng là [người nói, mã câu "chủ đề-câu" trong data.js]. 'B' = lượt của người chơi (chọn câu đúng), 'A' = người kia nói.
var DIALOGS = [
{ic:'👋', vi:'Gặp lại bạn cũ', en:'Meeting an old friend', l:[['A','0-0'],['B','0-5'],['A','0-3'],['B','0-4'],['A','0-7'],['B','0-8']]},
{ic:'🙋', vi:'Làm quen', en:'Getting to know someone', l:[['A','1-1'],['B','1-0'],['A','1-3'],['B','1-2'],['A','1-7'],['B','1-6'],['A','1-13']]},
{ic:'🙏', vi:'Nhờ giúp đỡ', en:'Asking for help', l:[['B','2-3'],['B','2-13'],['A','2-12'],['B','2-0'],['A','2-1']]},
{ic:'🍜', vi:'Ở nhà hàng', en:'At a restaurant', l:[['B','3-12'],['A','2-12'],['B','3-1'],['A','3-9'],['B','3-10'],['B','3-7']]},
{ic:'🛍️', vi:'Mua áo', en:'Buying clothes', l:[['B','4-4'],['A','2-4'],['B','4-5'],['A','2-12'],['B','4-6'],['B','4-7'],['A','2-4']]},
{ic:'🗺️', vi:'Hỏi đường ra ga', en:'Asking the way to the station', l:[['B','2-3'],['B','5-1'],['A','5-2'],['A','5-3'],['B','2-9'],['B','2-0'],['A','2-1']]},
{ic:'⏰', vi:'Hẹn gặp', en:'Making plans', l:[['A','6-2'],['B','6-9'],['A','6-3'],['B','6-4']]},
{ic:'🏠', vi:'Bữa tối ở nhà', en:'Dinner at home', l:[['A','7-8'],['B','7-7'],['A','7-11'],['B','2-0'],['A','7-9']]},
{ic:'💼', vi:'Cuối giờ làm', en:'End of the workday', l:[['B','8-5'],['A','8-10'],['A','8-3'],['B','8-4'],['B','8-6']]},
{ic:'❤️', vi:'Hỏi thăm sức khỏe', en:'Asking about health', l:[['A','9-5'],['B','9-0'],['B','9-2'],['A','9-14']]}
];
// TỪ VỰNG CÓ HÌNH: [hình, Việt, Anh, Nhật, Romaji, Hoa, Pinyin]
var VOCAB = [
{ic:'🍎', vi:'Trái cây', en:'Fruit', w:[
['🍎','quả táo','apple','りんご','ringo','苹果','píngguǒ'],['🍌','quả chuối','banana','バナナ','banana','香蕉','xiāngjiāo'],['🍇','quả nho','grapes','ぶどう','budō','葡萄','pútao'],
['🍉','dưa hấu','watermelon','すいか','suika','西瓜','xīguā'],['🍊','quả cam','orange','みかん','mikan','橙子','chéngzi'],['🍓','dâu tây','strawberry','いちご','ichigo','草莓','cǎoméi'],
['🍑','quả đào','peach','もも','momo','桃子','táozi'],['🍍','quả dứa','pineapple','パイナップル','painappuru','菠萝','bōluó'],['🥭','quả xoài','mango','マンゴー','mangō','芒果','mángguǒ'],
['🍋','quả chanh','lemon','レモン','remon','柠檬','níngméng']]},
{ic:'🐶', vi:'Con vật', en:'Animals', w:[
['🐶','con chó','dog','犬','inu','狗','gǒu'],['🐱','con mèo','cat','猫','neko','猫','māo'],['🐟','con cá','fish','魚','sakana','鱼','yú'],
['🐦','con chim','bird','鳥','tori','鸟','niǎo'],['🐮','con bò','cow','牛','ushi','牛','niú'],['🐷','con lợn','pig','豚','buta','猪','zhū'],
['🐔','con gà','chicken','鶏','niwatori','鸡','jī'],['🐴','con ngựa','horse','馬','uma','马','mǎ'],['🐘','con voi','elephant','象','zō','大象','dàxiàng'],
['🐒','con khỉ','monkey','猿','saru','猴子','hóuzi']]},
{ic:'🍚', vi:'Đồ ăn uống', en:'Food & drinks', w:[
['🍚','cơm','rice','ご飯','gohan','米饭','mǐfàn'],['🍜','mì','noodles','麺','men','面条','miàntiáo'],['🍞','bánh mì','bread','パン','pan','面包','miànbāo'],
['🥚','trứng','egg','卵','tamago','鸡蛋','jīdàn'],['🥛','sữa','milk','牛乳','gyūnyū','牛奶','niúnǎi'],['☕','cà phê','coffee','コーヒー','kōhī','咖啡','kāfēi'],
['🍵','trà','tea','お茶','ocha','茶','chá'],['💧','nước','water','水','mizu','水','shuǐ'],['🍰','bánh ngọt','cake','ケーキ','kēki','蛋糕','dàngāo'],
['🍦','kem','ice cream','アイスクリーム','aisukurīmu','冰淇淋','bīngqílín']]},
{ic:'📱', vi:'Đồ vật', en:'Things', w:[
['📱','điện thoại','phone','電話','denwa','电话','diànhuà'],['💻','máy tính','computer','パソコン','pasokon','电脑','diànnǎo'],['📖','quyển sách','book','本','hon','书','shū'],
['✏️','bút chì','pencil','鉛筆','enpitsu','铅笔','qiānbǐ'],['👜','cái túi','bag','かばん','kaban','包','bāo'],['⌚','đồng hồ','watch','時計','tokei','手表','shǒubiǎo'],
['🔑','chìa khóa','key','鍵','kagi','钥匙','yàoshi'],['☂️','cái ô','umbrella','傘','kasa','雨伞','yǔsǎn'],['👓','kính mắt','glasses','眼鏡','megane','眼镜','yǎnjìng'],
['🪑','cái ghế','chair','椅子','isu','椅子','yǐzi']]},
{ic:'🚗', vi:'Xe cộ & nơi chốn', en:'Transport & places', w:[
['🚗','ô tô','car','車','kuruma','汽车','qìchē'],['🚌','xe buýt','bus','バス','basu','公交车','gōngjiāochē'],['🚲','xe đạp','bicycle','自転車','jitensha','自行车','zìxíngchē'],
['✈️','máy bay','airplane','飛行機','hikōki','飞机','fēijī'],['🚆','tàu hỏa','train','電車','densha','火车','huǒchē'],['🚕','tắc-xi','taxi','タクシー','takushī','出租车','chūzūchē'],
['🚢','tàu thủy','ship','船','fune','船','chuán'],['🏍️','xe máy','motorbike','バイク','baiku','摩托车','mótuōchē'],['🏠','ngôi nhà','house','家','ie','房子','fángzi'],
['🏥','bệnh viện','hospital','病院','byōin','医院','yīyuàn']]},
{ic:'☀️', vi:'Thiên nhiên', en:'Nature', w:[
['☀️','mặt trời','sun','太陽','taiyō','太阳','tàiyáng'],['🌙','mặt trăng','moon','月','tsuki','月亮','yuèliang'],['⭐','ngôi sao','star','星','hoshi','星星','xīngxing'],
['🌧️','mưa','rain','雨','ame','雨','yǔ'],['❄️','tuyết','snow','雪','yuki','雪','xuě'],['🌳','cái cây','tree','木','ki','树','shù'],
['🌸','bông hoa','flower','花','hana','花','huā'],['⛰️','ngọn núi','mountain','山','yama','山','shān'],['🌊','biển','sea','海','umi','海','hǎi'],
['🔥','lửa','fire','火','hi','火','huǒ']]}
];
