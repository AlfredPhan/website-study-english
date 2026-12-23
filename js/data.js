/* Nội dung học. Muốn thêm từ: chép một dòng theo mẫu
   từ|loại|phiên âm|nghĩa|câu ví dụ (phải chứa đúng từ đó)|dịch câu
   Mỗi bài cần đúng 12 từ. */
const RAW_UNITS = [
{ level:'A1', title:'Chào hỏi và làm quen', words:`
name|n|/neɪm/|tên|My name is Linh.|Tên tôi là Linh.
friend|n|/frend/|bạn bè|She is my best friend.|Cô ấy là bạn thân nhất của tôi.
meet|v|/miːt/|gặp gỡ|I want to meet your team.|Tôi muốn gặp nhóm của bạn.
nice|adj|/naɪs/|dễ mến, tốt|Your teacher is very nice.|Giáo viên của bạn rất dễ mến.
live|v|/lɪv/|sống, ở|We live in Da Nang.|Chúng tôi sống ở Đà Nẵng.
country|n|/ˈkʌntri/|đất nước|Vietnam is a beautiful country.|Việt Nam là một đất nước xinh đẹp.
speak|v|/spiːk/|nói (ngôn ngữ)|I speak a little English.|Tôi nói được một chút tiếng Anh.
language|n|/ˈlæŋɡwɪdʒ/|ngôn ngữ|English is a useful language.|Tiếng Anh là một ngôn ngữ hữu ích.
student|n|/ˈstuːdnt/|học sinh, sinh viên|He is a new student.|Cậu ấy là học sinh mới.
teacher|n|/ˈtiːtʃər/|giáo viên|My mother is a teacher.|Mẹ tôi là giáo viên.
job|n|/dʒɑːb/|nghề, công việc|I have a new job.|Tôi có một công việc mới.
welcome|v|/ˈwelkəm/|chào đón|They welcome every new guest.|Họ chào đón mọi vị khách mới.`,
 grammar:{ title:'Động từ to be: am, is, are', text:'Dùng <b>to be</b> để nói ai đó là ai, thế nào hoặc ở đâu. Chọn dạng theo chủ ngữ.',
  table:[['I','am','I am a student.'],['he / she / it','is','She is nice.'],['you / we / they','are','They are my friends.']],
  tip:'Tiếng Việt nói "Tôi mệt", nhưng tiếng Anh luôn cần to be: I <b>am</b> tired.',
  q:[['My name ___ Nam.','is|are|am','"My name" là số ít, tương đương "it".'],['We ___ from Vietnam.','are|is|am','"We" đi với are.'],['I ___ a student.','am|is|are','"I" luôn đi với am.'],['She ___ not my teacher.','is|are|am','Phủ định: thêm not sau is.'],['___ you a new student?','Are|Is|Do','Câu hỏi: đưa are lên trước you.']]}},
{ level:'A1', title:'Gia đình', words:`
family|n|/ˈfæməli/|gia đình|I love my family.|Tôi yêu gia đình mình.
mother|n|/ˈmʌðər/|mẹ|My mother is at home.|Mẹ tôi đang ở nhà.
father|n|/ˈfɑːðər/|bố|Her father is a doctor.|Bố cô ấy là bác sĩ.
brother|n|/ˈbrʌðər/|anh trai, em trai|My brother likes football.|Anh trai tôi thích bóng đá.
sister|n|/ˈsɪstər/|chị gái, em gái|His sister lives in Hue.|Chị gái anh ấy sống ở Huế.
parents|n|/ˈperənts/|bố mẹ|Your parents are very kind.|Bố mẹ bạn rất tốt bụng.
child|n|/tʃaɪld/|đứa trẻ, con|The child is asleep.|Đứa trẻ đang ngủ.
husband|n|/ˈhʌzbənd/|chồng|Her husband can cook well.|Chồng cô ấy nấu ăn giỏi.
wife|n|/waɪf/|vợ|His wife is my friend.|Vợ anh ấy là bạn tôi.
young|adj|/jʌŋ/|trẻ|My aunt is still young.|Dì tôi vẫn còn trẻ.
old|adj|/oʊld/|già, cũ|This is an old photo.|Đây là một bức ảnh cũ.
help|v|/help/|giúp đỡ|I help my parents every day.|Tôi giúp bố mẹ mỗi ngày.`,
 grammar:{ title:'Sở hữu: my, your, his và \'s', text:'Đặt tính từ sở hữu <b>trước</b> danh từ. Với tên người, thêm <b>\'s</b>.',
  table:[['I → my','you → your','my family'],['he → his','she → her','her husband'],['we → our','they → their','their child'],['Lan','Lan\'s','Lan\'s brother']],
  tip:'His hay her tùy vào <b>người sở hữu</b>, không tùy vào vật: chồng của cô ấy là <b>her</b> husband.',
  q:[['Mai loves ___ husband.','her|his|she','Người sở hữu là Mai (nữ) nên dùng her.'],['This is ___ house. (của Nam)','Nam\'s|Nam|Nams','Tên người + \'s.'],['We help ___ parents.','our|us|we','we → our.'],['He lives with ___ wife.','his|her|he','Người sở hữu là he nên dùng his.'],['What is ___ name?','your|you|yours','Trước danh từ dùng your.']]}},
{ level:'A1', title:'Ăn uống', words:`
rice|n|/raɪs/|cơm, gạo|We eat rice every day.|Chúng tôi ăn cơm mỗi ngày.
water|n|/ˈwɔːtər/|nước|Can I have some water?|Cho tôi xin chút nước được không?
coffee|n|/ˈkɔːfi/|cà phê|I drink coffee in the morning.|Tôi uống cà phê vào buổi sáng.
bread|n|/bred/|bánh mì|She buys fresh bread.|Cô ấy mua bánh mì mới ra lò.
chicken|n|/ˈtʃɪkɪn/|thịt gà, con gà|He wants chicken and rice.|Anh ấy muốn ăn cơm với thịt gà.
vegetable|n|/ˈvedʒtəbl/|rau củ|A carrot is a vegetable.|Cà rốt là một loại rau củ.
fruit|n|/fruːt/|trái cây|This fruit is very sweet.|Loại trái cây này rất ngọt.
breakfast|n|/ˈbrekfəst/|bữa sáng|I have breakfast at seven.|Tôi ăn sáng lúc bảy giờ.
hungry|adj|/ˈhʌŋɡri/|đói|Are you hungry now?|Bây giờ bạn có đói không?
delicious|adj|/dɪˈlɪʃəs/|ngon|Your soup is delicious.|Món súp của bạn rất ngon.
drink|v|/drɪŋk/|uống|They drink tea after dinner.|Họ uống trà sau bữa tối.
cook|v|/kʊk/|nấu ăn|I cook dinner for my family.|Tôi nấu bữa tối cho gia đình.`,
 grammar:{ title:'Hiện tại đơn', text:'Dùng cho thói quen và sự thật. Với <b>he, she, it</b>, thêm <b>-s</b> hoặc <b>-es</b> vào động từ.',
  table:[['I / you / we / they','drink','They drink tea.'],['he / she / it','drinks','She drinks coffee.'],['Phủ định','don\'t / doesn\'t','He doesn\'t eat meat.'],['Câu hỏi','Do / Does','Do you like fish?']],
  tip:'Đã có doesn\'t hoặc does thì động từ trở về nguyên mẫu: She doesn\'t <b>drink</b>.',
  q:[['She ___ coffee every morning.','drinks|drink|drinking','She → thêm -s.'],['They ___ meat.','don\'t eat|doesn\'t eat|not eat','They → don\'t + nguyên mẫu.'],['___ he like bread?','Does|Do|Is','he → Does.'],['My father ___ very well.','cooks|cook|cooking','My father = he → thêm -s.'],['He doesn\'t ___ breakfast.','have|has|having','Sau doesn\'t là nguyên mẫu.']]}},
{ level:'A1', title:'Một ngày của tôi', words:`
morning|n|/ˈmɔːrnɪŋ/|buổi sáng|I run in the morning.|Tôi chạy bộ vào buổi sáng.
evening|n|/ˈiːvnɪŋ/|buổi tối|We watch TV in the evening.|Chúng tôi xem TV vào buổi tối.
work|v|/wɜːrk/|làm việc|I work in a small office.|Tôi làm việc ở một văn phòng nhỏ.
sleep|v|/sliːp/|ngủ|Babies sleep a lot.|Em bé ngủ rất nhiều.
start|v|/stɑːrt/|bắt đầu|We start class at eight.|Chúng tôi bắt đầu học lúc tám giờ.
finish|v|/ˈfɪnɪʃ/|kết thúc, làm xong|I finish work at five.|Tôi làm xong việc lúc năm giờ.
early|adv|/ˈɜːrli/|sớm|She gets up early.|Cô ấy dậy sớm.
late|adj|/leɪt/|muộn, trễ|Sorry, I am late.|Xin lỗi, tôi đến muộn.
always|adv|/ˈɔːlweɪz/|luôn luôn|He is always busy.|Anh ấy luôn luôn bận.
usually|adv|/ˈjuːʒuəli/|thường xuyên|I usually walk to school.|Tôi thường đi bộ đến trường.
never|adv|/ˈnevər/|không bao giờ|She never drinks coffee.|Cô ấy không bao giờ uống cà phê.
busy|adj|/ˈbɪzi/|bận rộn|Monday is a busy day.|Thứ Hai là một ngày bận rộn.`,
 grammar:{ title:'Nói về giờ giấc: at, on, in', text:'Ba giới từ chỉ thời gian, đi từ thời điểm nhỏ đến khoảng lớn.',
  table:[['at','giờ cụ thể','at seven, at night'],['on','ngày, thứ','on Monday, on 2 May'],['in','buổi, tháng, năm','in the morning, in July']],
  tip:'Always, usually, never đứng <b>trước</b> động từ thường nhưng <b>sau</b> to be: I never smoke / I am never late.',
  q:[['I get up ___ six.','at|on|in','Giờ cụ thể → at.'],['We don\'t work ___ Sunday.','on|in|at','Thứ trong tuần → on.'],['My birthday is ___ July.','in|on|at','Tháng → in.'],['She ___ late.','is never|never is|never','never đứng sau to be.'],['I drink tea ___ the evening.','in|at|on','in the morning / evening.']]}},
{ level:'A1', title:'Nhà cửa', words:`
house|n|/haʊs/|ngôi nhà|Their house is near the river.|Ngôi nhà của họ gần con sông.
kitchen|n|/ˈkɪtʃɪn/|nhà bếp|Dad is in the kitchen.|Bố đang ở trong bếp.
bedroom|n|/ˈbedruːm/|phòng ngủ|My bedroom has a big window.|Phòng ngủ của tôi có cửa sổ lớn.
window|n|/ˈwɪndoʊ/|cửa sổ|Please open the window.|Làm ơn mở cửa sổ.
door|n|/dɔːr/|cửa ra vào|Close the door, please.|Làm ơn đóng cửa ra vào.
table|n|/ˈteɪbl/|cái bàn|Your keys are on the table.|Chìa khóa của bạn ở trên bàn.
chair|n|/tʃer/|cái ghế|This chair is not comfortable.|Cái ghế này không thoải mái.
bed|n|/bed/|cái giường|The cat is under the bed.|Con mèo ở dưới gầm giường.
clean|adj|/kliːn/|sạch sẽ|The room is always clean.|Căn phòng luôn sạch sẽ.
small|adj|/smɔːl/|nhỏ|We have a small garden.|Chúng tôi có một khu vườn nhỏ.
quiet|adj|/ˈkwaɪət/|yên tĩnh|I need a quiet place.|Tôi cần một nơi yên tĩnh.
neighbor|n|/ˈneɪbər/|hàng xóm|Our neighbor has three dogs.|Hàng xóm của chúng tôi có ba con chó.`,
 grammar:{ title:'There is và there are', text:'Dùng để nói "có" cái gì đó ở đâu. Số ít dùng <b>is</b>, số nhiều dùng <b>are</b>.',
  table:[['Số ít','there is','There is a table.'],['Số nhiều','there are','There are two chairs.'],['Phủ định','isn\'t / aren\'t','There isn\'t a window.'],['Câu hỏi','Is / Are there','Are there any beds?']],
  tip:'Đừng dịch "có" thành have khi nói về nơi chốn: <b>There is</b> a cat under the bed.',
  q:[['___ a big window in my room.','There is|There are|It has','Một cửa sổ → there is.'],['There ___ four chairs.','are|is|have','Bốn cái ghế → are.'],['___ there a kitchen?','Is|Are|Has','a kitchen là số ít.'],['There aren\'t ___ beds.','any|some|a','Phủ định số nhiều dùng any.'],['There ___ a door here.','isn\'t|aren\'t|doesn\'t','a door là số ít.']]}},
{ level:'A1', title:'Mua sắm', words:`
buy|v|/baɪ/|mua|I need to buy some milk.|Tôi cần mua ít sữa.
sell|v|/sel/|bán|Do you sell umbrellas?|Ở đây có bán ô không?
price|n|/praɪs/|giá tiền|The price is too high.|Giá tiền cao quá.
cheap|adj|/tʃiːp/|rẻ|This bag is cheap but good.|Cái túi này rẻ mà tốt.
expensive|adj|/ɪkˈspensɪv/|đắt|That watch is very expensive.|Chiếc đồng hồ kia rất đắt.
money|n|/ˈmʌni/|tiền|I don't have much money.|Tôi không có nhiều tiền.
pay|v|/peɪ/|trả tiền|Can I pay by card?|Tôi trả bằng thẻ được không?
size|n|/saɪz/|kích cỡ|What size do you need?|Bạn cần cỡ nào?
shirt|n|/ʃɜːrt/|áo sơ mi|He has a white shirt.|Anh ấy có một chiếc áo sơ mi trắng.
shoes|n|/ʃuːz/|đôi giày|These shoes are too small.|Đôi giày này chật quá.
wear|v|/wer/|mặc, đeo|I never wear a hat.|Tôi không bao giờ đội mũ.
customer|n|/ˈkʌstəmər/|khách hàng|The customer wants a smaller size.|Khách hàng muốn cỡ nhỏ hơn.`,
 grammar:{ title:'How much và how many', text:'Danh từ <b>đếm được</b> đi với many, danh từ <b>không đếm được</b> đi với much.',
  table:[['many','đếm được','How many shirts?'],['much','không đếm được','How much water?'],['a lot of','cả hai','a lot of money'],['How much','hỏi giá','How much is it?']],
  tip:'Money là danh từ <b>không</b> đếm được trong tiếng Anh: how <b>much</b> money.',
  q:[['How ___ is this shirt?','much|many|money','Hỏi giá → how much.'],['How ___ shoes does she have?','many|much|a lot','shoes đếm được → many.'],['I don\'t have ___ money.','much|many|a','money không đếm được → much.'],['There are ___ customers today.','a lot of|much|a lot','a lot of + danh từ.'],['How much ___ these shoes?','are|is|do','these shoes là số nhiều → are.']]}},
{ level:'A2', title:'Đi lại trong thành phố', words:`
street|n|/striːt/|con phố|The bank is across the street.|Ngân hàng ở bên kia phố.
station|n|/ˈsteɪʃn/|nhà ga, bến|Where is the train station?|Nhà ga tàu hỏa ở đâu?
ticket|n|/ˈtɪkɪt/|vé|I bought a ticket online.|Tôi đã mua vé trên mạng.
corner|n|/ˈkɔːrnər/|góc|Turn right at the corner.|Rẽ phải ở góc đường.
turn|v|/tɜːrn/|rẽ, quay|Go straight, then turn left.|Đi thẳng rồi rẽ trái.
bridge|n|/brɪdʒ/|cây cầu|We walked across the bridge.|Chúng tôi đi bộ qua cầu.
drive|v|/draɪv/|lái xe|My sister is learning to drive.|Chị tôi đang học lái xe.
cross|v|/krɔːs/|băng qua|Be careful when you cross the road.|Hãy cẩn thận khi băng qua đường.
near|adj|/nɪr/|gần|My office is near the market.|Văn phòng tôi gần chợ.
far|adj|/fɑːr/|xa|Is the museum far from here?|Bảo tàng có xa đây không?
wait|v|/weɪt/|chờ đợi|They wait for the bus together.|Họ cùng nhau chờ xe buýt.
lost|adj|/lɔːst/|bị lạc|Excuse me, I am lost.|Xin lỗi, tôi bị lạc đường.`,
 grammar:{ title:'Hiện tại tiếp diễn', text:'Dùng cho việc <b>đang diễn ra</b>: to be + động từ thêm <b>-ing</b>.',
  table:[['I','am waiting','I am waiting for you.'],['he / she / it','is driving','She is driving.'],['you / we / they','are crossing','They are crossing.'],['Câu hỏi','be + S + -ing','Are you coming?']],
  tip:'Có now, right now hoặc Look! thường là tiếp diễn. Có every day thường là hiện tại đơn.',
  q:[['Look! They ___ the street.','are crossing|cross|crossing','Look! → đang diễn ra.'],['I ___ for the bus now.','am waiting|wait|waiting','now → am + -ing.'],['She ___ to work every day.','drives|is driving|drive','every day → hiện tại đơn.'],['What ___ you doing?','are|do|is','be đứng trước you.'],['He isn\'t ___ now.','driving|drive|drives','Sau isn\'t là -ing.']]}},
{ level:'A2', title:'Thời tiết và cuối tuần', words:`
weather|n|/ˈweðər/|thời tiết|The weather is lovely today.|Thời tiết hôm nay thật đẹp.
rain|n|/reɪn/|mưa|We stayed home because of the rain.|Chúng tôi ở nhà vì trời mưa.
sunny|adj|/ˈsʌni/|có nắng|It will be sunny tomorrow.|Ngày mai trời sẽ có nắng.
cold|adj|/koʊld/|lạnh|It gets cold in December.|Trời trở lạnh vào tháng Mười Hai.
umbrella|n|/ʌmˈbrelə/|cái ô|Don't forget your umbrella.|Đừng quên mang ô.
weekend|n|/ˈwiːkend/|cuối tuần|What did you do last weekend?|Cuối tuần trước bạn làm gì?
park|n|/pɑːrk/|công viên|The children are playing in the park.|Bọn trẻ đang chơi trong công viên.
beach|n|/biːtʃ/|bãi biển|Let's go to the beach.|Đi ra bãi biển đi.
plan|n|/plæn/|kế hoạch|Do you have a plan for Saturday?|Bạn có kế hoạch gì cho thứ Bảy chưa?
relax|v|/rɪˈlæks/|thư giãn|I just want to relax at home.|Tôi chỉ muốn thư giãn ở nhà.
outside|adv|/ˌaʊtˈsaɪd/|bên ngoài|It is too hot outside.|Bên ngoài nóng quá.
join|v|/dʒɔɪn/|tham gia|Would you like to join us?|Bạn có muốn tham gia cùng chúng tôi không?`,
 grammar:{ title:'Dự định: be going to', text:'Dùng <b>be going to + nguyên mẫu</b> khi đã có kế hoạch, hoặc khi thấy dấu hiệu rõ ràng.',
  table:[['Kế hoạch','am / is / are going to','I am going to relax.'],['Dấu hiệu','is going to','It is going to rain.'],['Quyết định tức thì','will','OK, I will help you.']],
  tip:'Vừa nghĩ ra ngay lúc nói thì dùng <b>will</b>, đã tính từ trước thì dùng <b>going to</b>.',
  q:[['We ___ visit Hue next week.','are going to|going to|are go to','are + going to + nguyên mẫu.'],['Look at those clouds. It ___ rain.','is going to|goes to|will be','Có dấu hiệu rõ → is going to.'],['She is going to ___ us.','join|joins|joining','Sau to là nguyên mẫu.'],['The phone is ringing. I ___ get it.','will|am going|going to','Quyết định ngay lúc nói → will.'],['___ you going to cook tonight?','Are|Do|Will','Câu hỏi: đưa are lên trước.']]}},
{ level:'A2', title:'Sức khỏe', words:`
health|n|/helθ/|sức khỏe|Sleep is good for your health.|Giấc ngủ tốt cho sức khỏe của bạn.
headache|n|/ˈhedeɪk/|cơn đau đầu|I have a terrible headache.|Tôi bị đau đầu kinh khủng.
doctor|n|/ˈdɑːktər/|bác sĩ|You should see a doctor.|Bạn nên đi khám bác sĩ.
medicine|n|/ˈmedɪsn/|thuốc|Take this medicine after meals.|Uống thuốc này sau bữa ăn.
tired|adj|/ˈtaɪərd/|mệt mỏi|He looks tired today.|Hôm nay trông anh ấy mệt mỏi.
sick|adj|/sɪk/|ốm, bệnh|She stayed home because she was sick.|Cô ấy ở nhà vì bị ốm.
exercise|n|/ˈeksərsaɪz/|việc tập thể dục|Exercise helps me sleep better.|Tập thể dục giúp tôi ngủ ngon hơn.
hurt|v|/hɜːrt/|đau, làm đau|My feet hurt after the walk.|Chân tôi đau sau chuyến đi bộ.
rest|v|/rest/|nghỉ ngơi|You need to rest for two days.|Bạn cần nghỉ ngơi hai ngày.
habit|n|/ˈhæbɪt/|thói quen|Reading before bed is a good habit.|Đọc sách trước khi ngủ là thói quen tốt.
healthy|adj|/ˈhelθi/|khỏe mạnh, lành mạnh|Try to eat healthy food.|Hãy cố ăn đồ ăn lành mạnh.
smoke|v|/smoʊk/|hút thuốc|You must not smoke in here.|Bạn không được hút thuốc trong này.`,
 grammar:{ title:'Khuyên bảo: should và must', text:'<b>should</b> là lời khuyên, <b>must</b> là bắt buộc. Theo sau luôn là động từ nguyên mẫu, không có to.',
  table:[['should','nên','You should rest.'],['shouldn\'t','không nên','You shouldn\'t smoke.'],['must','bắt buộc','You must stop here.'],['mustn\'t','cấm','You mustn\'t park here.']],
  tip:'Không thêm -s và không thêm to: She <b>should see</b> a doctor.',
  q:[['You look tired. You ___ rest.','should|shouldn\'t|mustn\'t','Lời khuyên → should.'],['He should ___ a doctor.','see|sees|to see','should + nguyên mẫu.'],['You ___ smoke in a hospital.','mustn\'t|must|should','Điều bị cấm → mustn\'t.'],['You ___ drink coffee at midnight.','shouldn\'t|should|must','Lời khuyên không nên → shouldn\'t.'],['___ I take this medicine now?','Should|Am|Have','Câu hỏi: đưa should lên trước.']]}},
{ level:'A2', title:'Những chuyến đi', words:`
travel|v|/ˈtrævl/|đi du lịch, di chuyển|I love to travel by train.|Tôi thích đi du lịch bằng tàu hỏa.
trip|n|/trɪp/|chuyến đi|How was your trip to Sapa?|Chuyến đi Sapa của bạn thế nào?
airport|n|/ˈerpɔːrt/|sân bay|We got to the airport at noon.|Chúng tôi đến sân bay lúc trưa.
hotel|n|/hoʊˈtel/|khách sạn|The hotel was close to the beach.|Khách sạn ở gần bãi biển.
passport|n|/ˈpæspɔːrt/|hộ chiếu|Can I see your passport?|Cho tôi xem hộ chiếu của bạn.
suitcase|n|/ˈsuːtkeɪs/|va li|My suitcase is too heavy.|Va li của tôi nặng quá.
arrive|v|/əˈraɪv/|đến nơi|What time does the bus arrive?|Mấy giờ xe buýt đến nơi?
visit|v|/ˈvɪzɪt/|ghé thăm|We want to visit the old town.|Chúng tôi muốn ghé thăm phố cổ.
flight|n|/flaɪt/|chuyến bay|Our flight was two hours late.|Chuyến bay của chúng tôi trễ hai tiếng.
photo|n|/ˈfoʊtoʊ/|bức ảnh|Could you take a photo of us?|Bạn chụp giúp chúng tôi một bức ảnh nhé?
memory|n|/ˈmeməri/|kỷ niệm, trí nhớ|That summer is my favorite memory.|Mùa hè đó là kỷ niệm tôi thích nhất.
abroad|adv|/əˈbrɔːd/|ở nước ngoài|She studied abroad for a year.|Cô ấy học ở nước ngoài một năm.`,
 grammar:{ title:'Quá khứ đơn', text:'Dùng cho việc <b>đã xong</b> ở một thời điểm trong quá khứ. Động từ thường thêm <b>-ed</b>, nhiều động từ bất quy tắc phải nhớ.',
  table:[['visit','visited','We visited Hoi An.'],['go','went','I went by train.'],['take','took','She took a photo.'],['Phủ định','didn\'t + nguyên mẫu','He didn\'t come.']],
  tip:'Gặp yesterday, last week, ago, in 2020 thì nghĩ ngay tới quá khứ đơn.',
  q:[['We ___ to Da Lat last year.','went|go|gone','go → went.'],['She ___ a lot of photos.','took|taked|taken','take → took.'],['I didn\'t ___ my passport.','bring|brought|brings','Sau didn\'t là nguyên mẫu.'],['___ you enjoy the trip?','Did|Do|Were','Câu hỏi quá khứ → Did.'],['The hotel ___ very quiet.','was|were|is being','the hotel là số ít → was.']]}},
{ level:'A2', title:'Thành phố hay làng quê', words:`
crowded|adj|/ˈkraʊdɪd/|đông đúc|The market is crowded before Tet.|Chợ đông đúc trước Tết.
noisy|adj|/ˈnɔɪzi/|ồn ào|My street is noisy at night.|Phố tôi ồn ào vào ban đêm.
peaceful|adj|/ˈpiːsfl/|yên bình|Life here is slow and peaceful.|Cuộc sống ở đây chậm rãi và yên bình.
traffic|n|/ˈtræfɪk/|giao thông, xe cộ|There is heavy traffic at six.|Sáu giờ xe cộ rất đông.
building|n|/ˈbɪldɪŋ/|tòa nhà|That building has forty floors.|Tòa nhà kia có bốn mươi tầng.
village|n|/ˈvɪlɪdʒ/|ngôi làng|My grandparents live in a village.|Ông bà tôi sống ở một ngôi làng.
modern|adj|/ˈmɑːdərn/|hiện đại|They live in a modern apartment.|Họ sống trong một căn hộ hiện đại.
safe|adj|/seɪf/|an toàn|Is it safe to walk here?|Đi bộ ở đây có an toàn không?
dangerous|adj|/ˈdeɪndʒərəs/|nguy hiểm|This road is dangerous at night.|Con đường này nguy hiểm vào ban đêm.
pollution|n|/pəˈluːʃn/|sự ô nhiễm|Air pollution is a serious problem.|Ô nhiễm không khí là vấn đề nghiêm trọng.
convenient|adj|/kənˈviːniənt/|tiện lợi|Living downtown is very convenient.|Sống ở trung tâm rất tiện lợi.
nature|n|/ˈneɪtʃər/|thiên nhiên|He feels happy close to nature.|Anh ấy thấy hạnh phúc khi gần thiên nhiên.`,
 grammar:{ title:'So sánh hơn và so sánh nhất', text:'Tính từ ngắn thêm <b>-er / -est</b>. Tính từ dài dùng <b>more / the most</b>.',
  table:[['cheap','cheaper','the cheapest'],['noisy','noisier','the noisiest'],['modern','more modern','the most modern'],['good','better','the best'],['bad','worse','the worst']],
  tip:'Không dùng cả hai cùng lúc: sai là "more cheaper", đúng là <b>cheaper</b>.',
  q:[['The city is ___ than the village.','noisier|noisy|more noisier','noisy → noisier.'],['This is the ___ building here.','most modern|more modern|modernest','Tính từ dài, so sánh nhất.'],['Trains are safer ___ motorbikes.','than|then|that','So sánh hơn luôn có than.'],['Her English is ___ than mine.','better|gooder|best','good → better.'],['It was the ___ day of my life.','best|better|good','the + so sánh nhất.']]}},
{ level:'B1', title:'Công việc', words:`
meeting|n|/ˈmiːtɪŋ/|cuộc họp|The meeting lasted two hours.|Cuộc họp kéo dài hai tiếng.
colleague|n|/ˈkɑːliːɡ/|đồng nghiệp|A colleague showed me the system.|Một đồng nghiệp chỉ cho tôi hệ thống.
deadline|n|/ˈdedlaɪn/|hạn chót|We finished one day before the deadline.|Chúng tôi xong trước hạn chót một ngày.
experience|n|/ɪkˈspɪriəns/|kinh nghiệm|Do you have any experience in sales?|Bạn có kinh nghiệm bán hàng không?
interview|n|/ˈɪntərvjuː/|buổi phỏng vấn|I have a job interview on Friday.|Tôi có buổi phỏng vấn xin việc vào thứ Sáu.
salary|n|/ˈsæləri/|tiền lương|The salary depends on your skills.|Tiền lương tùy vào kỹ năng của bạn.
manager|n|/ˈmænɪdʒər/|quản lý|Our manager listens to everyone.|Quản lý của chúng tôi lắng nghe mọi người.
improve|v|/ɪmˈpruːv/|cải thiện|I want to improve my English.|Tôi muốn cải thiện tiếng Anh.
skill|n|/skɪl/|kỹ năng|Listening is an important skill.|Lắng nghe là một kỹ năng quan trọng.
apply|v|/əˈplaɪ/|ứng tuyển, nộp đơn|You can apply for the job online.|Bạn có thể ứng tuyển công việc trên mạng.
hire|v|/ˈhaɪər/|thuê, tuyển dụng|They plan to hire ten people.|Họ dự định tuyển dụng mười người.
responsible|adj|/rɪˈspɑːnsəbl/|chịu trách nhiệm|She is responsible for the budget.|Cô ấy chịu trách nhiệm về ngân sách.`,
 grammar:{ title:'Hiện tại hoàn thành', text:'<b>have / has + phân từ hai</b>. Dùng cho trải nghiệm, hoặc việc bắt đầu trong quá khứ và còn liên quan đến hiện tại.',
  table:[['for','khoảng thời gian','for three years'],['since','mốc bắt đầu','since 2021'],['already / yet','đã / chưa','I haven\'t applied yet.'],['ever / never','đã từng / chưa từng','Have you ever failed?']],
  tip:'Nói rõ thời điểm quá khứ (yesterday, in 2019) thì phải dùng <b>quá khứ đơn</b>, không dùng hoàn thành.',
  q:[['I have worked here ___ 2021.','since|for|in','2021 là mốc → since.'],['She ___ three interviews this week.','has had|have had|has have','She → has + had.'],['We haven\'t finished ___.','yet|already|ever','Phủ định dùng yet ở cuối câu.'],['He ___ the company in 2019.','joined|has joined|joins','Có thời điểm rõ → quá khứ đơn.'],['Have you ever ___ a team?','managed|manage|managing','have + phân từ hai.']]}},
{ level:'B1', title:'Công nghệ', words:`
device|n|/dɪˈvaɪs/|thiết bị|You can use the app on any device.|Bạn có thể dùng ứng dụng trên mọi thiết bị.
password|n|/ˈpæswɜːrd/|mật khẩu|Never share your password with anyone.|Đừng bao giờ chia sẻ mật khẩu với ai.
download|v|/ˌdaʊnˈloʊd/|tải xuống|It takes a minute to download the file.|Mất một phút để tải xuống tệp này.
screen|n|/skriːn/|màn hình|I dropped my phone and broke the screen.|Tôi làm rơi điện thoại và vỡ màn hình.
account|n|/əˈkaʊnt/|tài khoản|Create a free account to continue.|Tạo tài khoản miễn phí để tiếp tục.
message|n|/ˈmesɪdʒ/|tin nhắn|I got your message this morning.|Tôi nhận được tin nhắn của bạn sáng nay.
search|v|/sɜːrtʃ/|tìm kiếm|You can search by name or date.|Bạn có thể tìm kiếm theo tên hoặc ngày.
update|n|/ˈʌpdeɪt/|bản cập nhật|The new update fixed the problem.|Bản cập nhật mới đã sửa lỗi đó.
privacy|n|/ˈpraɪvəsi/|quyền riêng tư|Many users worry about their privacy.|Nhiều người dùng lo về quyền riêng tư.
useful|adj|/ˈjuːsfl/|hữu ích|This website is really useful.|Trang web này thật sự hữu ích.
connect|v|/kəˈnekt/|kết nối|I can't connect to the wifi.|Tôi không kết nối được wifi.
delete|v|/dɪˈliːt/|xóa|Did you delete the old files?|Bạn đã xóa các tệp cũ chưa?`,
 grammar:{ title:'Câu điều kiện loại 1', text:'Nói về việc <b>có thể xảy ra</b>: If + hiện tại đơn, will + nguyên mẫu.',
  table:[['If','hiện tại đơn','If you forget it,'],['Kết quả','will + nguyên mẫu','you will need a new one.'],['unless','trừ khi','unless you save it']],
  tip:'Không đặt will ở vế có if: If it <b>rains</b>, I will stay home.',
  q:[['If you click here, the file ___.','will download|downloads will|downloaded','Vế kết quả dùng will.'],['If she ___ the password, call me.','forgets|will forget|forgot','Vế if dùng hiện tại đơn.'],['You will lose it ___ you save it.','unless|if|when','unless = trừ khi.'],['If it doesn\'t work, I ___ it.','will delete|delete will|deleted','will + nguyên mẫu.'],['What will you do if the wifi ___?','stops|will stop|stopped','he / she / it → thêm -s.']]}},
{ level:'B1', title:'Cảm xúc và các mối quan hệ', words:`
excited|adj|/ɪkˈsaɪtɪd/|háo hức|I am excited about the concert.|Tôi háo hức về buổi hòa nhạc.
disappointed|adj|/ˌdɪsəˈpɔɪntɪd/|thất vọng|She was disappointed with the result.|Cô ấy thất vọng với kết quả.
proud|adj|/praʊd/|tự hào|Your parents must be proud of you.|Bố mẹ bạn hẳn rất tự hào về bạn.
nervous|adj|/ˈnɜːrvəs/|hồi hộp, lo lắng|He gets nervous before every exam.|Cậu ấy hồi hộp trước mỗi kỳ thi.
trust|v|/trʌst/|tin tưởng|I trust her with my secrets.|Tôi tin tưởng kể bí mật cho cô ấy.
argue|v|/ˈɑːrɡjuː/|cãi nhau, tranh luận|They argue about money all the time.|Họ suốt ngày cãi nhau về tiền bạc.
apologize|v|/əˈpɑːlədʒaɪz/|xin lỗi|You should apologize to your brother.|Bạn nên xin lỗi em trai mình.
support|v|/səˈpɔːrt/|ủng hộ, hỗ trợ|My friends support me in everything.|Bạn bè ủng hộ tôi trong mọi việc.
lonely|adj|/ˈloʊnli/|cô đơn|I felt lonely in the new city.|Tôi thấy cô đơn ở thành phố mới.
grateful|adj|/ˈɡreɪtfl/|biết ơn|We are grateful for your help.|Chúng tôi biết ơn sự giúp đỡ của bạn.
honest|adj|/ˈɑːnɪst/|trung thực|To be honest, I don't like it.|Thành thật mà nói, tôi không thích nó.
forgive|v|/fərˈɡɪv/|tha thứ|Can you ever forgive me?|Bạn có thể tha thứ cho tôi không?`,
 grammar:{ title:'To do hay doing?', text:'Sau một số động từ ta dùng <b>to + nguyên mẫu</b>, sau một số khác dùng <b>-ing</b>.',
  table:[['want, decide, hope','to + V','I decided to apologize.'],['enjoy, avoid, finish','V-ing','She avoids arguing.'],['giới từ (of, about…)','V-ing','tired of waiting'],['stop','V-ing','Stop shouting.']],
  tip:'Người cảm thấy thì dùng <b>-ed</b>, vật gây cảm xúc thì dùng <b>-ing</b>: I am bored / The film is boring.',
  q:[['I enjoy ___ with old friends.','talking|to talk|talk','enjoy + V-ing.'],['They decided ___ each other.','to forgive|forgiving|forgive','decide + to V.'],['She is tired of ___.','arguing|to argue|argue','Sau giới từ of dùng V-ing.'],['The news was ___.','disappointing|disappointed|disappoint','Sự việc gây cảm xúc → -ing.'],['We hope ___ you soon.','to see|seeing|see','hope + to V.']]}},
{ level:'B1', title:'Môi trường', words:`
environment|n|/ɪnˈvaɪrənmənt/|môi trường|We all need a clean environment.|Tất cả chúng ta cần môi trường sạch.
waste|n|/weɪst/|rác thải, sự lãng phí|The factory produces a lot of waste.|Nhà máy tạo ra rất nhiều rác thải.
recycle|v|/ˌriːˈsaɪkl/|tái chế|We recycle paper and glass at school.|Chúng tôi tái chế giấy và thủy tinh ở trường.
protect|v|/prəˈtekt/|bảo vệ|These laws protect wild animals.|Các luật này bảo vệ động vật hoang dã.
plastic|n|/ˈplæstɪk/|nhựa|Most of these bottles are plastic.|Hầu hết những cái chai này là nhựa.
energy|n|/ˈenərdʒi/|năng lượng|Solar energy is getting cheaper.|Năng lượng mặt trời đang rẻ hơn.
reduce|v|/rɪˈduːs/|giảm bớt|We must reduce traffic in the city.|Chúng ta phải giảm bớt xe cộ trong thành phố.
climate|n|/ˈklaɪmət/|khí hậu|The climate is changing quickly.|Khí hậu đang thay đổi nhanh chóng.
forest|n|/ˈfɔːrɪst/|khu rừng|The forest is home to many birds.|Khu rừng là nhà của nhiều loài chim.
damage|n|/ˈdæmɪdʒ/|thiệt hại|The storm caused serious damage.|Cơn bão gây thiệt hại nghiêm trọng.
solution|n|/səˈluːʃn/|giải pháp|There is no easy solution.|Không có giải pháp dễ dàng nào.
future|n|/ˈfjuːtʃər/|tương lai|What will cities look like in the future?|Thành phố trong tương lai sẽ trông thế nào?`,
 grammar:{ title:'Câu bị động', text:'Dùng khi <b>việc xảy ra</b> quan trọng hơn người làm: to be + phân từ hai.',
  table:[['Hiện tại','is / are + V3','Paper is recycled.'],['Quá khứ','was / were + V3','Trees were cut down.'],['Tương lai','will be + V3','It will be protected.'],['Người làm','by …','by the students']],
  tip:'Thì nằm ở <b>to be</b>, còn động từ chính luôn là phân từ hai.',
  q:[['A lot of plastic ___ every day.','is used|is using|uses','Hiện tại bị động: is + V3.'],['The forest ___ by a fire in 2019.','was damaged|damaged|is damaged','2019 → was + V3.'],['These bottles can be ___.','recycled|recycle|recycling','can be + V3.'],['The trees were planted ___ students.','by|from|with','Người làm → by.'],['A solution ___ soon.','will be found|will find|is find','Tương lai: will be + V3.']]}}
];

const POS = {n:'danh từ', v:'động từ', adj:'tính từ', adv:'trạng từ'};
const LEVEL_NAME = {A1:'Mới bắt đầu', A2:'Cơ bản', B1:'Trung cấp'};
const WORDS = [], WORD = {};
const UNITS = RAW_UNITS.map((u, i) => {
  const words = u.words.trim().split('\n').map(line => {
    const [en, pos, ipa, vi, ex, exVi] = line.split('|');
    const w = {en, pos, ipa, vi, ex, exVi, unit:i};
    WORDS.push(w); WORD[en] = w; return w;
  });
  const g = {...u.grammar, q: u.grammar.q.map(([text, opts, why]) => ({text, opts: opts.split('|'), why}))};
  return {id:i, level:u.level, title:u.title, words, grammar:g};
});
const LESSON_KINDS = ['Từ mới 1', 'Từ mới 2', 'Ngữ pháp', 'Tổng ôn'];

/* Cặp âm người Việt hay nhầm */
const PAIRS = `ship|con tàu|sheep|con cừu|i ngắn và i dài
live|sống|leave|rời đi|i ngắn và i dài
fill|làm đầy|feel|cảm thấy|i ngắn và i dài
bed|cái giường|bad|tệ|e và æ
men|những người đàn ông|man|người đàn ông|e và æ
pen|cái bút|pan|cái chảo|e và æ
three|số ba|tree|cái cây|th và t
thin|gầy, mỏng|tin|thiếc|th và t
thank|cảm ơn|tank|xe tăng, bể|th và t
think|nghĩ|sink|bồn rửa|th và s
mouth|miệng|mouse|con chuột|th và s
light|ánh sáng|right|đúng, bên phải|l và r
long|dài|wrong|sai|l và r
glass|thủy tinh|grass|cỏ|l và r
rice|cơm, gạo|rise|mọc lên|âm cuối s và z
price|giá tiền|prize|giải thưởng|âm cuối s và z
sea|biển|she|cô ấy|s và sh
sue|kiện|shoe|chiếc giày|s và sh
share|chia sẻ|chair|cái ghế|sh và ch
wash|rửa|watch|xem, đồng hồ|sh và ch
seat|chỗ ngồi|seed|hạt giống|âm cuối t và d
bike|xe đạp|bite|cắn|âm cuối k và t
nice|dễ mến|nine|số chín|âm cuối s và n
pull|kéo|pool|bể bơi|u ngắn và u dài
full|đầy|fool|kẻ ngốc|u ngắn và u dài
coat|áo khoác|caught|đã bắt được|oʊ và ɔː`.split('\n').map(l => {
  const [a, av, b, bv, note] = l.split('|'); return {a, av, b, bv, note};
});

const FIVE = `water:nước,house:ngôi nhà,bread:bánh mì,fruit:trái cây,happy:vui vẻ,music:âm nhạc,light:ánh sáng,night:ban đêm,river:dòng sông,beach:bãi biển,plant:cây trồng,smile:nụ cười,dream:giấc mơ,sleep:ngủ,learn:học,write:viết,speak:nói,think:suy nghĩ,laugh:cười,dance:nhảy múa,green:màu xanh lá,white:màu trắng,black:màu đen,brown:màu nâu,table:cái bàn,chair:cái ghế,phone:điện thoại,clock:đồng hồ,watch:đồng hồ đeo tay,paper:giấy,money:tiền,price:giá tiền,cheap:rẻ,sugar:đường ăn,lemon:quả chanh,apple:quả táo,grape:quả nho,peach:quả đào,tiger:con hổ,horse:con ngựa,mouse:con chuột,sheep:con cừu,snake:con rắn,cloud:đám mây,storm:cơn bão,sunny:có nắng,rainy:có mưa,earth:trái đất,world:thế giới,heart:trái tim,mouth:cái miệng,teeth:hàm răng,brain:bộ não,blood:máu,shirt:áo sơ mi,shoes:đôi giày,dress:cái váy,train:tàu hỏa,truck:xe tải,plane:máy bay,drive:lái xe,visit:ghé thăm,start:bắt đầu,early:sớm,today:hôm nay,month:tháng,seven:số bảy,eight:số tám,three:số ba,first:đầu tiên,young:trẻ,heavy:nặng,quick:nhanh,quiet:yên tĩnh,clean:sạch sẽ,dirty:bẩn,sweet:ngọt,spicy:cay,honey:mật ong,salad:món rau trộn,steak:bít tết,knife:con dao,spoon:cái thìa,plate:cái đĩa,glass:ly thủy tinh,floor:sàn nhà,brick:viên gạch,build:xây dựng,paint:sơn vẽ,story:câu chuyện,novel:tiểu thuyết,movie:bộ phim,actor:diễn viên,doubt:nghi ngờ,trust:tin tưởng,proud:tự hào,angry:tức giận,brave:dũng cảm,lucky:may mắn,peace:hòa bình,power:sức mạnh,skill:kỹ năng,voice:giọng nói,sound:âm thanh,field:cánh đồng,ocean:đại dương`
  .split(',').map(x => x.split(':'));

if (typeof module !== 'undefined') module.exports = {UNITS, WORDS, WORD, PAIRS, FIVE};
