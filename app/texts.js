// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Thai, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "hotel", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["เปิด", "pòet", "Open"],
    ["วันนี้ปิด", "wan-níi pìt", "Closed today"],
    ["ทางออก", "thaang ɔ̀ɔk", "Exit"],
    ["ห้องน้ำ", "hɔ̂ng-náam", "Toilet"],
    ["ร้านขายยา", "ráan khǎai yaa", "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ploy introduces herself", kind: "An introduction", lines: [
    ["สวัสดีค่ะ ฉันชื่อพลอย", "sa-wàt-dii khâ, chǎn chûue phloi", "Hello! My name is Ploy."],
    ["ฉันอยู่กรุงเทพ", "chǎn yùu krung-thêep", "I live in Bangkok."],
    ["ฉันอายุสามสิบ เป็นครูค่ะ", "chǎn aa-yú sǎam-sìp, pen khruu khâ", "I'm thirty, and I'm a teacher."],
    ["แต่งงานแล้ว มีลูกสองคน", "tɛ̀ng-ngaan lɛ́ɛo, mii lûuk sɔ̌ɔng khon", "I'm married and I have two children."],
    ["ฉันชอบดนตรีค่ะ", "chǎn chɔ̂ɔp don-trii khâ", "I like music."],
  ], questions: [
    ["How old is Ploy?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["สวัสดีครับ ขอโทษที่มาสาย", "sa-wàt-dii khráp, khɔ̌ɔ-thôot thîi maa sǎai", "Hi! Sorry, I'm late."],
    ["ฝนตกหนักมาก", "fǒn tòk nàk mâak", "It's raining a lot."],
    ["ผมอยู่บนรถเมล์", "phǒm yùu bon rót-mee", "I'm on the bus."],
    ["อีกสิบนาทีถึงร้านกาแฟครับ", "ìik sìp naa-thii thǔeng ráan kaa-fɛɛ khráp", "I'll be at the café in ten minutes."],
    ["หิวข้าวมาก! เจอกันครับ", "hǐu khâao mâak! joe kan khráp", "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "food-shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["ไปตลาดหน่อยนะ", "pai tà-làat nɔ̀i ná", "Please go to the market."],
    ["เราต้องซื้อขนมปัง นม และไข่", "rao tɔ̂ng súue kha-nǒm-pang, nom, lɛ́ khài", "We need bread, milk and eggs."],
    ["แล้วก็มะเขือเทศหนึ่งกิโล", "lɛ́ɛo kɔ̂ɔ ma-khǔea-thêet nùeng kì-loo", "And a kilo of tomatoes."],
    ["อย่าซื้อปลานะ แพงไป", "yàa súue plaa ná, phɛɛng pai", "Don't buy fish: it's too expensive."],
    ["ขอบคุณค่ะ เจอกันตอนเย็น", "khɔ̀ɔp-khun khâ, joe kan tɔɔn yen", "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "already", voice: "female", title: "A message from Chiang Mai", kind: "A message", lines: [
    ["สวัสดีค่ะ ตอนนี้ฉันอยู่เชียงใหม่", "sa-wàt-dii khâ, tɔɔn-níi chǎn yùu chiang-mài", "Hi! I'm in Chiang Mai now."],
    ["มาที่นี่ครั้งแรก สวยมาก", "maa thîi-nîi khráng rɛ̂ɛk, sǔai mâak", "This is my first time here, and it's very beautiful."],
    ["เมื่อวานไปพิพิธภัณฑ์", "mûea-waan pai phí-phít-thá-phan", "Yesterday I went to the museum."],
    ["อาหารอร่อยมาก แล้วก็ถูก", "aa-hǎan a-rɔ̀i mâak, lɛ́ɛo kɔ̂ɔ thùuk", "The food is very good, and it's cheap."],
    ["พรุ่งนี้ฝนจะตก ก็เลยอยู่โรงแรม", "phrûng-níi fǒn jà tòk, kɔ̂ɔ loei yùu roong-rɛɛm", "Tomorrow it will rain, so I'm staying at the hotel."],
    ["คิดถึงนะ", "khít-thǔeng ná", "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["สวัสดีจ้ะลูก วันนี้เป็นยังไงบ้าง", "sa-wàt-dii jâ lûuk, wan-níi pen yang-ngai bâang", "Hello, my dear! How are you today?"],
    ["แม่บอกว่าเป็นไข้", "mɛ̂ɛ bɔ̀ɔk wâa pen khâi", "Your mum says you have a fever."],
    ["ดื่มชาแล้วก็นอนเยอะๆ", "dùuem chaa lɛ́ɛo kɔ̂ɔ nɔɔn yóe-yóe", "Drink tea and sleep a lot."],
    ["พรุ่งนี้อย่าไปทำงานนะ", "phrûng-níi yàa pai tham-ngaan ná", "Don't go to work tomorrow."],
    ["ยายอธิษฐานให้นะ", "yaai a-thít-thǎan hâi ná", "I'm praying for you."],
    ["หายไวๆ นะ ขอพระเจ้าอวยพร", "hǎai wai-wai ná, khɔ̌ɔ phrá-jâo uai-phɔɔn", "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["วันหนึ่ง มาลีไปตลาด", "wan nùeng, maa-lii pai tà-làat", "One day Malee went to the market."],
    ["อยู่ๆ เขาพูดว่า \"กระเป๋าสตางค์อยู่ที่ไหน\"", "yùu-yùu khǎo phûut wâa \"kra-pǎo sà-taang yùu thîi-nǎi\"", "Suddenly she said: “Where is my wallet?”"],
    ["เขากังวลมาก", "khǎo kang-won mâak", "She was very worried."],
    ["ผู้ชายคนหนึ่งพูดว่า \"นี่กระเป๋าของคุณไหมครับ\"", "phûu-chaai khon nùeng phûut wâa \"nîi kra-pǎo khɔ̌ɔng khun mǎi khráp\"", "A man said: “Is this your wallet?”"],
    ["\"ใช่ค่ะ ขอบคุณค่ะ\" มาลีพูด", "\"châi khâ, khɔ̀ɔp-khun khâ\" maa-lii phûut", "“Yes! Thank you!” said Malee."],
    ["สุดท้ายเขาก็ดีใจ \"ขอบคุณพระเจ้า\"", "sùt-tháai khǎo kɔ̂ɔ dii-jai \"khɔ̀ɔp-khun phrá-jâo\"", "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Malee go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
