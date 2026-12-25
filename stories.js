// القصص: [العنوان, النص, الأسئلة] — كل سطر: السؤال~الإجابة الصحيحة~خطأ~خطأ
const STORIES=[
['My Cat',"This is my cat. Her name is Lulu. Lulu is small and white. She has green eyes. She likes milk and fish. She sleeps on my bed. In the morning, she plays with a red ball. My mother gives her food. Lulu does not like water. I love my cat.",
`What is the cat's name?~Lulu~Mimi~Susu
Is Lulu big or small?~small~big~tall
What color is Lulu?~white~black~brown
What color are her eyes?~green~blue~brown
What does she like to drink?~milk~juice~tea
What does she like to eat?~fish~bread~rice
Where does she sleep?~on the bed~on the chair~in the garden
When does she play?~in the morning~at night~in the evening
What does she play with?~a ball~a doll~a book
What color is the ball?~red~green~yellow
Who gives her food?~my mother~my father~my sister
What does Lulu not like?~water~milk~fish
Lulu is a ...~cat~dog~bird
"Small" means~صغير~كبير~طويل
"White" means~أبيض~أسود~أحمر
"Sleeps" means~ينام~يأكل~يلعب
"Eyes" means~عيون~آذان~أيدي
The opposite of "small" is~big~white~new
She ... green eyes.~has~have~is
I ... my cat.~love~loves~loving`],
['Omar\'s Day',"Omar is eight years old. He gets up at six o'clock. He washes his face and brushes his teeth. He eats eggs and bread for breakfast. He goes to school by bus. His favorite subject is English. He plays football with his friend Sami. He comes home at two o'clock. He does his homework in his room. He goes to bed at nine o'clock.",
`How old is Omar?~eight~six~nine
When does he get up?~at six~at nine~at two
What does he wash?~his face~his car~his bag
What does he brush?~his teeth~his shoes~his hat
What does he eat for breakfast?~eggs and bread~rice and fish~cake and juice
How does he go to school?~by bus~by train~on foot
What is his favorite subject?~English~Math~Science
What does he play?~football~tennis~basketball
Who is his friend?~Sami~Ali~Hany
When does he come home?~at two~at six~at eight
Where does he do his homework?~in his room~at school~in the park
When does he go to bed?~at nine~at two~at six
"Breakfast" means~الفطار~الغدا~العشا
"Friend" means~صديق~مدرس~أخ
"Homework" means~الواجب~الامتحان~الدرس
"Gets up" means~يصحى~ينام~يرجع
Omar ... to school by bus.~goes~go~going
He ... his homework.~does~do~doing
The opposite of "goes" is~comes~plays~eats
How many clock times are in the story?~three~one~five`],
['In the Park',"Today is Friday. The weather is sunny and warm. Mona and her family are in the park. There is a big tree near the lake. Her father is sitting under the tree. He is reading a newspaper. Her mother is making sandwiches. Her brother Adam is riding his bike. Mona is flying a yellow kite. Three ducks are swimming in the lake. Everyone is happy.",
`What day is it?~Friday~Sunday~Monday
How is the weather?~sunny and warm~cold and rainy~windy and cold
Where is the family?~in the park~at home~at school
What is near the lake?~a big tree~a small house~a red car
Who is sitting under the tree?~her father~her mother~Adam
What is the father reading?~a newspaper~a story~a letter
What is the mother making?~sandwiches~a cake~soup
Who is Adam?~Mona's brother~Mona's father~Mona's friend
What is Adam riding?~a bike~a horse~a bus
What is Mona flying?~a kite~a plane~a balloon
What color is the kite?~yellow~red~blue
How many ducks are there?~three~two~five
Where are the ducks?~in the lake~under the tree~in the sky
How does everyone feel?~happy~sad~angry
"Lake" means~بحيرة~بحر~جبل
"Weather" means~الطقس~الوقت~المكان
"Under" means~تحت~فوق~بجانب
There ... a big tree.~is~are~am
Ducks ... swimming.~are~is~am
Mona ... flying a kite.~is~are~be`],
['The Market',"Last Saturday, Hana went to the market with her grandmother. They walked because the market was near their house. First, they bought red tomatoes and green cucumbers. Then they bought a big watermelon. The watermelon was very heavy, so a kind man helped them. Hana wanted some strawberries, but they were too expensive. Her grandmother bought bananas instead. They returned home at noon. In the afternoon, they cooked lunch together. Hana was tired but happy.",
`When did Hana go to the market?~last Saturday~last Friday~yesterday
Who did she go with?~her grandmother~her mother~her aunt
How did they go?~They walked~By bus~By car
Why did they walk?~The market was near~They had no money~The weather was nice
What did they buy first?~tomatoes and cucumbers~a watermelon~bananas
What color were the tomatoes?~red~green~yellow
What color were the cucumbers?~green~red~white
What was very heavy?~the watermelon~the bananas~the tomatoes
Who helped them?~a kind man~a police officer~her father
What did Hana want?~strawberries~mangoes~grapes
Why didn't they buy strawberries?~They were expensive~They were bad~There were none
What did they buy instead?~bananas~apples~oranges
When did they return home?~at noon~at night~in the morning
What did they do in the afternoon?~cooked lunch~watched TV~slept
How did Hana feel?~tired but happy~sad and angry~bored
The past of "go" is~went~goed~gone
The past of "buy" is~bought~buyed~brought
"Heavy" means~ثقيل~خفيف~كبير
"Expensive" means~غالي~رخيص~طازج
The opposite of "heavy" is~light~big~strong`],
['The Lost Key',"Youssef came home from school yesterday and could not open the door. His key was not in his pocket. At first, he felt worried because his parents were still at work. He sat on the stairs and tried to remember his day. In the morning, he had the key in his bag. At break time, he took out his lunch box in the library garden. Maybe the key fell there. He walked back to school quickly. The guard, Mr. Adel, smiled and showed him a small key with a blue ring. A girl had found it under a bench. Youssef thanked him and promised to be more careful.",
`When did this happen?~yesterday~last week~this morning
What couldn't Youssef open?~the door~the window~his bag
When he got home, the key was missing from ...~his pocket~under the bench~the guard's hand
Why was he worried?~His parents were at work~It was raining~He was hungry
Where did he sit?~on the stairs~on a chair~in the car
What did he try to do?~remember his day~break the door~call a friend
Where was the key in the morning?~in his bag~on the table~in the door
What did he take out at break time?~his lunch box~his pencil case~his phone
Where was he at break time?~in the library garden~in the classroom~on the bus
How did he walk back?~quickly~slowly~sadly
Who is Mr. Adel?~the guard~the teacher~his father
What color was the key ring?~blue~red~black
Who found the key?~a girl~a boy~the principal
Where was the key found?~under a bench~in the library~on the stairs
What did Youssef promise?~to be more careful~to come early~to buy a new key
"Worried" means~قلقان~سعيد~متحمس
"Promised" means~وعد~نسي~سأل
The past of "find" is~found~finded~founded
The past of "fall" is~fell~falled~felt
The opposite of "quickly" is~slowly~carefully~happily`]
,
['The School Garden',"Our school had an empty piece of land behind the library. Last October, our science teacher, Ms. Salma, suggested turning it into a garden. The students were divided into three teams. The first team removed the stones and rubbish. The second team planted tomatoes, mint and onions. My team was responsible for watering the plants every morning. At first, nothing happened, and some students became impatient. After two weeks, tiny green leaves appeared. In January, we picked our first tomatoes. We sold some of them to the teachers and used the money to buy new seeds. I learned that good things need time and care.",
`Where was the empty land?~behind the library~in front of the gate~next to the canteen
When did the project start?~last October~last January~last week
Who suggested the garden?~Ms. Salma~the principal~a student
What does Ms. Salma teach?~science~English~art
How many teams were there?~three~two~four
What did the first team remove?~stones and rubbish~old trees~broken desks
Which plant did the second team grow?~mint~wheat~roses
What was the writer's team responsible for?~watering~planting~selling
How often did they water the plants?~every morning~every evening~once a week
Why did some students become impatient?~Nothing happened at first~The work was dirty~The teacher was late
When did leaves appear?~after two weeks~after two days~after two months
When did they pick the first tomatoes?~in January~in October~in March
Who bought the tomatoes?~the teachers~the parents~the neighbours
What did they buy with the money?~new seeds~new books~a water tank
What did the writer learn?~Good things need time~Gardens are easy~Tomatoes are expensive
"Suggested" means~اقترح~رفض~نسي
"Responsible for" means~مسؤول عن~خائف من~مهتم بشراء
"Impatient" means~قليل الصبر~متعاون~مريض
The opposite of "empty" is~full~wide~clean
The students ... into three teams.~were divided~was divided~are dividing`],
['The Honest Driver',"Mr. Kamal has been a taxi driver in Alexandria for fifteen years. One rainy evening, he drove an old woman from the train station to her daughter's house. She was carrying two suitcases and a small brown bag. When she got out, she paid him and hurried inside because of the rain. An hour later, while Mr. Kamal was cleaning his car, he found the bag under the back seat. Inside it, there was a large amount of money and some medical papers. Although he needed money to repair his taxi, he did not think of keeping it. He drove back to the house immediately. The woman was crying, because the money was for her husband's operation. She offered him a reward, but he politely refused it.",
`How long has Mr. Kamal been a driver?~fifteen years~five years~fifty years
Where does he work?~in Alexandria~in Cairo~in Aswan
What was the weather like?~rainy~sunny~foggy
Who was his passenger?~an old woman~a young man~a doctor
Where did he pick her up?~at the train station~at the airport~at the hospital
Where was she going?~to her daughter's house~to her son's office~to a hotel
How many suitcases did she have?~two~one~three
What color was the small bag?~brown~black~blue
Why did she hurry inside?~because of the rain~because she was late~because it was dark
When did he find the bag?~an hour later~the next day~a week later
Where was the bag?~under the back seat~on the front seat~in the street
What was with the money?~medical papers~a passport~photos
What did he need money for?~to repair his taxi~to buy a house~to travel
Why was the woman crying?~The money was for an operation~She was cold~Her daughter was away
What did he do with the reward?~He refused it~He took half~He asked for more
"Immediately" means~فوراً~ببطء~أحياناً
"Reward" means~مكافأة~غرامة~أجرة
"Refused" means~رفض~قبل~طلب
... he needed money, he returned it.~Although~Because~So
While he ... his car, he found the bag.~was cleaning~cleans~has cleaned`],
['A Trip to Luxor',"During the mid-year holiday, Nour's family travelled to Luxor by night train. Nour had never visited Upper Egypt before, so she was extremely excited. They arrived early in the morning and left their luggage at a small hotel by the Nile. Their guide, Mina, took them to Karnak Temple first. He explained that different kings had added to the temple over many centuries. Nour was amazed by the huge columns, which were covered with carvings. In the afternoon, they crossed the river on a felucca. The next day, they visited the Valley of the Kings, where photography was not allowed inside some tombs, so Nour drew what she saw in her notebook. On the way home, she decided that she wanted to study history.",
`When did the family travel?~during the mid-year holiday~in the summer~during Eid
How did they travel?~by night train~by plane~by bus
Had Nour visited Upper Egypt before?~No, never~Yes, once~Yes, many times
How did she feel before the trip?~extremely excited~very bored~a little afraid
When did they arrive?~early in the morning~at noon~late at night
Where was their hotel?~by the Nile~near the station~in the desert
Who was Mina?~their guide~Nour's brother~the hotel owner
Which place did they visit first?~Karnak Temple~the Valley of the Kings~the museum
Who added to the temple?~different kings~one king only~tourists
What amazed Nour?~the huge columns~the small shops~the hotel
What covered the columns?~carvings~cloth~glass
How did they cross the river?~on a felucca~over a bridge~by car
When did they visit the Valley of the Kings?~the next day~the same morning~a week later
Why did Nour draw?~Photography was not allowed~Her camera was broken~Mina asked her to
What did she decide to study?~history~medicine~engineering
"Luggage" means~الأمتعة~التذاكر~النقود
"Allowed" means~مسموح~ممنوع~مطلوب
"Century" means~قرن~عقد~سنة
Nour ... Upper Egypt before this trip.~had never visited~has never visit~never visiting
The columns, ... were huge, amazed her.~which~who~where`],
['The Science Competition',"When the school announced a science competition, Karim wanted to build a robot, but his partner, Laila, thought they should solve a real problem. Her grandfather often forgot to take his medicine, which worried the whole family. After a long discussion, they agreed to design a box that would light up and ring at the right time. Their first model failed because the battery was too weak. Karim felt like giving up, yet Laila reminded him that every failure teaches something. They tested three more models before one finally worked properly. On the day of the competition, other projects looked more impressive than theirs. However, the judges praised their idea because it was simple, cheap and useful. They won second prize, and her grandfather became their first user.",
`What did the school announce?~a science competition~a school trip~a sports day
What did Karim want to build at first?~a robot~a car~a clock
What did Laila think they should do?~solve a real problem~copy a project~work alone
Who was Karim's partner?~Laila~Salma~Nour
What problem did her grandfather have?~He forgot his medicine~He could not walk~He lost his keys
What would the box do?~light up and ring~speak and move~open the door
Why did the first model fail?~The battery was weak~The box was too big~The light was broken
How did Karim feel after the failure?~like giving up~very proud~excited
What did Laila remind him?~Failure teaches something~Robots are better~Time was over
How many models did they make in all?~four~three~two
How did other projects look?~more impressive~much worse~exactly the same
Why did the judges praise their idea?~It was simple, cheap and useful~It was the biggest~It was expensive
Which prize did they win?~second~first~third
Who was the first user?~Laila's grandfather~a judge~Karim
"Discussion" means~مناقشة~مشاجرة~مسابقة
"Impressive" means~مبهر~ممل~بسيط
"Giving up" means~الاستسلام~المحاولة~النجاح
"However" is used to show~contrast~reason~time
They agreed ... a box.~to design~designing~design
If the battery had been stronger, the first model ... .~might have worked~will work~works`],
['The Old Library',"Few people in our town still visited the old public library, and the council was considering closing it. Its shelves were dusty, the roof leaked, and the opening hours suited almost nobody. Yasmin, a university student who had learned to read there, refused to accept that it was no longer needed. Instead of simply complaining, she interviewed residents to find out what would bring them back. Parents asked for story sessions, while young people wanted a quiet place with reliable internet. Having collected over three hundred signatures, she presented her findings to the council. The members were sceptical at first, since the budget was limited. She therefore proposed that volunteers should run the activities and local businesses should pay for repairs. The council agreed to a six-month trial. By the end of it, the number of visitors had tripled, and nobody mentioned closing the library again.",
`What was the council considering?~closing the library~building a new school~selling books
What was wrong with the roof?~It leaked~It was too low~It had fallen
What was the problem with the opening hours?~They suited almost nobody~They were too long~They changed daily
Who was Yasmin?~a university student~a council member~the librarian
Why was the library special to her?~She had learned to read there~Her mother worked there~She lived next door
What did she do instead of just complaining?~interviewed residents~wrote a novel~cleaned the roof
What did parents ask for?~story sessions~computer games~a café
What did young people want?~quiet and reliable internet~loud music~sports lessons
How many signatures did she collect?~over three hundred~about thirty~exactly three thousand
Why were the members sceptical?~The budget was limited~She was rude~The town was large
Who would run the activities?~volunteers~teachers only~the council
Who would pay for repairs?~local businesses~the students~Yasmin
How long was the trial?~six months~six weeks~one year
What happened to the number of visitors?~It tripled~It halved~It stayed the same
"Sceptical" means~متشكك~متحمس~غاضب
"Reliable" means~يُعتمد عليه~رخيص~سريع الغضب
"Proposed" means~اقترح~رفض~دفع
The opposite of "limited" is~unlimited~small~late
... collected the signatures, she went to the council.~Having~Have~Had
She proposed that volunteers ... the activities.~should run~running~to run`]
,
['The Night Shift',"Dr. Hala had been working at the village clinic for only three weeks when the storm arrived. By nine o'clock, the electricity had gone out and the only road to the city was flooded. Shortly afterwards, a farmer rushed in carrying his six-year-old son, who was struggling to breathe. The boy had eaten a biscuit containing nuts, and his lips were beginning to swell. Hala recognised the signs of a severe allergic reaction at once. Her hands were trembling, but her voice remained calm. She gave the adrenaline injection while the nurse held a torch, and then phoned the hospital to arrange a transfer as soon as the water went down. Within minutes, the child's breathing improved. She stayed beside him until dawn, aware that the symptoms might return. Years later, she would say that it was the night she stopped wondering whether she was good enough to be a doctor.",
`How long had Dr. Hala worked at the clinic?~three weeks~three years~three days
What happened to the road?~It was flooded~It was closed for repairs~It was crowded
Who brought the boy in?~his father, a farmer~his mother, a nurse~a neighbour
How old was the boy?~six~nine~three
What had he eaten?~a biscuit with nuts~some spoiled fish~a green fruit
Which sign appeared on his face?~swelling lips~a red nose~closed eyes
What did Hala recognise?~an allergic reaction~a broken bone~a common cold
How did she appear while working?~Her voice stayed calm~She shouted~She cried
What did the nurse hold?~a torch~a phone~a blanket
Why did Hala phone the hospital?~to arrange a transfer~to ask for electricity~to report the farmer
When could the boy be moved?~when the water went down~immediately~after a week
Why did she stay until dawn?~The symptoms might return~She had no home~The nurse had left
What changed for Hala that night?~She stopped doubting herself~She left medicine~She moved to the city
"Struggling" means~يعاني بصعوبة~يلعب~يرتاح
"Trembling" means~ترتعش~تلمع~تتعرق
"Severe" means~شديد~بسيط~مؤقت
"Dawn" means~الفجر~الغروب~الظهيرة
The electricity ... by nine o'clock.~had gone out~has gone out~goes out
The boy, ... was struggling to breathe, needed help.~who~which~whose
"She would say" here describes~a later time~a daily habit today~a polite request`],
['The Forgotten Well',"For generations, the people of a small desert settlement had relied on a single well. When a company installed pipes from a distant station, the well was covered and gradually forgotten. Only old Uncle Saleh continued to clean around it, despite the jokes of younger neighbours. 'A man who has two sources of water sleeps better,' he would reply. One August, the main pipe burst, and engineers announced that repairs would take at least ten days. Bottled water soon ran short. It was then that someone remembered the well. Had Saleh not protected it, it would have been filled with sand. The villagers removed the cover and tested the water, which turned out to be safe after boiling. Nobody apologised in so many words. Instead, the following Friday, a group of young men arrived with tools and quietly began building a stone wall around it.",
`What had people relied on for generations?~a single well~a river~rainwater tanks
What replaced the well?~pipes from a distant station~a new well~water trucks
Who kept cleaning around the well?~Uncle Saleh~the engineers~the young men
How did younger neighbours react?~They joked about it~They helped him~They paid him
What did Saleh's saying mean?~A backup gives peace of mind~Sleeping saves water~Two men work better
When did the pipe burst?~in August~in April~in December
How long would repairs take at least?~ten days~two days~ten weeks
What soon ran short?~bottled water~bread~fuel
What would have happened without Saleh?~The well would be full of sand~The pipe would not burst~The company would leave
What did the villagers do before drinking?~tested the water~sold it~added sugar
The water was safe~after boiling~without any treatment~only for animals
How did people show they were sorry?~through their actions~with a long speech~with a letter
What did the young men build?~a stone wall~a new pipe~a house
"Relied on" means~اعتمد على~اشتكى من~ابتعد عن
"Despite" means~رغم~بسبب~بعد
"Gradually" means~تدريجياً~فجأة~نادراً
"Burst" means~انفجر~اتقفل~اتصلح
"Had Saleh not protected it" means~If Saleh had not protected it~Saleh did not protect it~Saleh must protect it
"Nobody apologised in so many words" means~Nobody said sorry directly~Everyone said sorry often~Nobody felt anything
"He would reply" expresses~a repeated past action~a future plan~an order`],
['The Translator',"When Rania was asked to translate for a meeting between a foreign buyer and a family of carpet weavers, she assumed it would be a simple afternoon's work. The buyer, Mr. Berg, spoke bluntly. The head of the family, Haj Mahmoud, spoke in proverbs and never refused anything directly. Within an hour, the two men were on the point of parting angrily. Mr. Berg interpreted the old man's politeness as agreement, whereas Haj Mahmoud considered the foreigner's directness an insult. Rania faced a dilemma. A translator is expected to be faithful to the words, yet the words alone were misleading both sides. Rather than secretly softening what was said, she asked for a pause and openly explained that 'We will see, God willing' did not necessarily mean yes, and that 'This price is impossible' was not intended to offend. Both men looked surprised, then relieved. The contract they eventually signed allowed twice as much time for delivery as Mr. Berg had first demanded.",
`What did Rania expect?~an easy job~a long journey~a legal case
What did the family make?~carpets~pottery~furniture
How did Mr. Berg speak?~bluntly~in proverbs~very softly
How did Haj Mahmoud speak?~in proverbs~rudely~in English
What did Haj Mahmoud never do?~refuse directly~offer tea~mention God
What almost happened within an hour?~They nearly left angrily~They signed the contract~Rania resigned
How did Mr. Berg understand the politeness?~as agreement~as an insult~as a joke
How did Haj Mahmoud see directness?~as an insult~as honesty~as weakness
What was Rania's dilemma?~Exact words were misleading~She did not know the language~She was not paid
What did she choose to do?~explain the difference openly~change the words secretly~stay silent
What did she ask for?~a pause~more money~another translator
What did "We will see, God willing" not necessarily mean?~yes~no~later
How did the men react at first?~They were surprised~They laughed loudly~They walked out
What did the final contract give?~double the delivery time~half the price~free carpets
"Bluntly" means~بصراحة مباشرة~بخجل~بغموض
"Dilemma" means~موقف محير~مكافأة~اتفاق
"Faithful" here means~أمين في النقل~متدين فقط~سريع
"Whereas" is used to show~contrast~result~purpose
"Rather than softening" means she~did not soften secretly~softened everything~refused to speak
A translator ... to be faithful.~is expected~expects~is expecting`],
['The Scholarship',"Tarek had dreamed of studying abroad for so long that he could hardly imagine any other future. When the email finally arrived, offering him a full scholarship, his family celebrated until midnight. Two weeks later, his father suffered a stroke. Although the doctors expected a partial recovery, it would be slow, and someone would have to manage the family's small shop. Tarek said nothing about postponing his studies, but his mother noticed that he had stopped packing. His younger sister, Dina, whom everyone regarded as the careless one, surprised them by spending her evenings studying the account books. 'You're not the only person in this family who can be relied upon,' she told him, sounding more hurt than angry. It had not occurred to Tarek that his sense of duty might also be a kind of pride. He wrote to the university, asked whether he could begin one term later, and spent the autumn teaching Dina everything he knew. In January, he boarded the plane without feeling that he was running away.",
`What had Tarek dreamed of?~studying abroad~owning a shop~becoming a doctor
What did the email offer?~a full scholarship~a job~a loan
What happened two weeks later?~His father had a stroke~The shop burned~Dina left home
What did doctors expect?~a slow, partial recovery~a quick, full recovery~no recovery at all
What needed managing?~the family shop~a farm~a school
How did his mother know he was hesitating?~He had stopped packing~He told her~She read his email
Who was Dina?~his younger sister~his older sister~his cousin
How did the family see Dina before?~as careless~as very serious~as proud
What did she study in the evenings?~the account books~medical books~a new language
How did she sound when she spoke to him?~more hurt than angry~very cheerful~completely calm
What had Tarek not realised?~His duty might include pride~His father disliked him~The shop was sold
What did he ask the university?~to start a term later~for more money~to study online
How did he spend the autumn?~teaching Dina~travelling~working in a hospital
When did he leave?~in January~in September~in June
"Postponing" means~تأجيل~إلغاء~تسريع
"Regarded as" means~يُعتبر~يُكافأ~يُراقب
"Duty" means~واجب~متعة~حق
"It had not occurred to him" means~He had not thought of it~It had not happened~He refused it
"So long that he could hardly imagine" expresses~result~contrast~condition
Dina, ... everyone regarded as careless, surprised them.~whom~which~whose`],
['The Photograph',"The photograph that made Laith famous showed a boy sitting alone on the steps of a demolished school, holding a satchel. It was reproduced in newspapers, praised for its honesty and eventually awarded a prize. What the caption did not mention was that the school had been knocked down to make way for a larger one, and that the boy was merely waiting for his mother, who was buying bread across the street. Laith had not staged the scene, nor had he written the caption. Still, he had seen it and remained silent, telling himself that an image speaks for itself. His conscience was less easily persuaded. Months later, invited to give a lecture, he projected the original photograph beside a second one, taken seconds afterwards, in which the boy was laughing as his mother approached. Some in the audience felt cheated; one editor warned that such candour would damage his reputation. Laith replied that a reputation which depended on other people's misunderstanding was hardly worth keeping.",
`What did the famous photograph show?~a boy alone on school steps~a mother buying bread~a new school
What was the boy holding?~a satchel~a loaf of bread~a camera
What did the picture receive?~a prize~a fine~a ban
Why had the old school been knocked down?~to build a larger one~because of a war~because of a flood
What was the boy really doing?~waiting for his mother~begging for food~mourning his school
Did Laith stage the scene?~No~Yes~The story does not say
Who wrote the caption?~someone other than Laith~Laith himself~the boy's mother
What was Laith's fault?~He stayed silent~He edited the image~He took money from the boy
What did he tell himself?~An image speaks for itself~Captions are always true~Prizes do not matter
What did he show at the lecture?~both photographs~only the prize~a film
What was the boy doing in the second photo?~laughing~crying~sleeping
How did some listeners feel?~cheated~bored~proud
What did the editor fear?~damage to his reputation~a court case~losing the photo
What was Laith's view?~A false reputation is not worth much~Reputation matters most~The editor was right about everything
"Demolished" means~مهدوم~مزدحم~مهجور فقط
"Conscience" means~الضمير~الوعي الطبي~الشهرة
"Candour" means~صراحة~غرور~مهارة
"Merely" means~مجرد~تقريباً~دائماً
"Nor had he written the caption" means~He also had not written it~He had written it~He would write it
What is the main idea?~A true image can still mislead~Cameras never lie~Children should not wait alone`]
,
['The Lighthouse Keeper',"When the authorities announced that the lighthouse would be automated, they offered Idris an early retirement with a modest pension. He accepted without protest, which puzzled his daughter, who had expected him to fight. For thirty-one years he had climbed those stairs twice a night, keeping a logbook in which weather, passing vessels and the occasional migrating bird were recorded with identical care. On his final evening, the new system was switched on. It worked flawlessly. Idris watched the beam sweep the water at precisely the intervals he would have chosen, and felt neither resentment nor relief, only a curious emptiness. A week later, a young fisherman knocked at his door. The automated light could warn him of the rocks, he said, but it could not tell him when the wind was about to turn. Had Idris, by any chance, kept those old notebooks? By spring, half a dozen fishermen were gathering at his table, copying out three decades of patterns that no instrument had thought to preserve.",
`What did the authorities decide?~to automate the lighthouse~to demolish it~to sell it
What was Idris offered?~early retirement~a new job~a promotion
Why was his daughter puzzled?~He did not resist~He refused the pension~He left the town
How long had he worked there?~thirty-one years~thirteen years~thirty years
How often did he climb the stairs?~twice a night~once a week~every hour
What did the logbook include?~weather, ships and birds~only ships~his expenses
How did the new system work?~perfectly~badly~only by day
How did Idris feel that evening?~empty~furious~relieved
Who visited him a week later?~a young fisherman~an official~a journalist
What could the automated light not do?~predict a change of wind~warn of rocks~shine at night
What did the visitor want?~the old notebooks~money~the lighthouse key
What happened by spring?~Fishermen gathered to copy the records~Idris returned to work~The system broke
What is the main idea?~Human experience holds what machines miss~Machines always fail~Retirement is harmful
"Modest" means~متواضع~ضخم~مؤقت
"Flawlessly" means~بلا أي عيب~ببطء~بصعوبة
"Resentment" means~استياء~امتنان~فضول
"Preserve" means~يحفظ~يهدم~يخترع
"Vessels" in this story means~ships~cups~blood tubes
"Had Idris kept those notebooks?" reports~the fisherman's question~a command~the daughter's opinion
"Neither resentment nor relief" means~he felt neither of them~he felt both~he felt only relief`],
['The Committee',"The proposal to cut down the ancient sycamore in the square had been on the committee's agenda for some months. Its roots were lifting the pavement, and an elderly man had already tripped and broken his wrist. Mrs. Nadia, who chaired the meetings, privately adored the tree; she had been photographed beneath it on her wedding day. Precisely for that reason, she distrusted her own objections. When a consultant reported that the trunk was sound and that the pavement could be raised on a timber walkway, she was tempted to announce the matter settled. Instead, she asked him what the walkway would cost over twenty years and who would be liable if someone else fell. The answers were less comfortable than she had hoped. It was the injured man himself who broke the deadlock. He had no wish, he said, to be remembered as the reason a three-hundred-year-old tree was felled. The walkway was approved by a single vote, on condition that it be inspected annually. Nadia abstained.",
`Which tree was in the square?~a sycamore~a palm~an olive tree
What problem did the roots cause?~They lifted the pavement~They blocked a well~They damaged a roof
What had happened to an elderly man?~He broke his wrist~He broke his leg~He lost his house
What was Mrs. Nadia's role?~She chaired the meetings~She was the consultant~She was the mayor's driver
Why was the tree personal to her?~It was in her wedding photo~She had planted it~Her house was made of it
Why did she distrust her objections?~She might be biased~She knew nothing about trees~Others had threatened her
What did the consultant report?~The trunk was healthy~The tree was dying~The walkway was impossible
What did she ask about?~long-term cost and liability~the age of the tree~the colour of the walkway
How were the answers?~less reassuring than hoped~better than expected~never given
Who broke the deadlock?~the injured man~Nadia~the consultant
What did the man not want?~to be the reason the tree was cut~to pay for the walkway~to attend again
By how much was the walkway approved?~one vote~all votes~ten votes
What condition was attached?~a yearly inspection~a new tree~a fee for visitors
What did Nadia do in the vote?~did not vote either way~voted for~voted against
"Liable" means~مسؤول قانونياً~متاح~محتمل النجاح
"Deadlock" means~طريق مسدود~قفل مكسور~موعد نهائي
"Felled" means~قُطعت~وقعت في الحب~زُرعت
"Sound" in "the trunk was sound" means~healthy~noisy~hollow
"On condition that it be inspected" uses~the subjunctive~the past perfect~a question form
Why is Nadia admirable?~She tested her own bias~She forced her view~She avoided all meetings`],
['The Ghostwriter',"Selim had written speeches for other people for nearly a decade and regarded himself as immune to their contents. A minister's optimism, a tycoon's humility: he could manufacture either before lunch. The commission from Mrs. Farida was different only in that she had very little to spend. She wanted a few pages to be read at the opening of a literacy centre named after her late husband. Over three afternoons she talked, and he took notes. Her husband, it emerged, had been unable to read until he was forty, and had concealed this from his employers by claiming to have mislaid his glasses. Selim's first draft was elegant, moving and, as Farida gently informed him, about somebody else. He had turned a stubborn, rather irritable man into a saint. 'He would have hated this,' she said. 'He threw his first exercise book at the wall.' The revised version kept the exercise book. At the ceremony, people laughed before they wept, and Selim, standing unnoticed at the back, found that for once he could not tell which sentences were his.",
`What was Selim's job?~writing speeches for others~teaching adults~publishing novels
How long had he done it?~nearly ten years~exactly three years~forty years
How did he see himself?~unaffected by the content~deeply moved by every speech~bad at his job
What was different about Farida's request at first?~She had little money~She was a minister~She wanted a book
What was the speech for?~opening a literacy centre~a wedding~an election
What had her husband been unable to do until forty?~read~drive~speak Arabic
How did he hide it?~by saying he had lost his glasses~by refusing to work~by paying a friend
How long did Farida talk with him?~over three afternoons~for one hour~for a month
What was wrong with the first draft?~It did not sound like him~It was too short~It had spelling mistakes
What had Selim turned him into?~a saint~a clown~a minister
What detail did the new version keep?~the thrown exercise book~the lost glasses shop~the price of the centre
How did the audience react?~laughed, then cried~stayed silent~left early
Where did Selim stand?~at the back~on the stage~outside the city
What does the ending suggest?~He had truly connected with the story~He forgot to write it~Farida wrote nothing
"Immune to" means~غير متأثر بـ~مهتم جداً بـ~خائف من
"Concealed" means~أخفى~أعلن~أصلح
"Mislaid" means~وضعه في غير مكانه~كسره~باعه
"Irritable" means~سريع الانفعال~هادئ~كريم
"He would have hated this" refers to~an imagined reaction~a past habit~a future plan
The phrase "about somebody else" is used to show~the draft was untrue to him~the wrong name was typed~another man paid`],
['The Seed Bank',"It is easy to assume that the most valuable things are those most fiercely guarded. The women of the Oweis valley, who had exchanged seeds for as long as anyone could remember, worked on the opposite principle: a variety held by one household was already half lost. When researchers arrived, proposing to store samples in a refrigerated vault in the capital, the response was courteous but wary. Umm Rabab, the most outspoken among them, did not object to the vault as such. What troubled her was the agreement that accompanied it, under which the institute could license the material to third parties. A seed in a freezer, she remarked, does not learn anything; the wheat in her field had been adjusting to drier winters for years. The younger researcher, to her credit, did not argue. She took the objection back to her superiors, at some risk to her own position. The revised agreement prohibited exclusive licensing and required that a portion of every sample be grown in the valley each season. Whether the institute will honour it indefinitely remains, of course, an open question.",
`What common assumption opens the text?~Valuable things are tightly guarded~Seeds are worthless~Old customs always die
How did the women protect varieties?~by sharing them widely~by locking them away~by selling them
What did a variety held by one home face?~a high risk of loss~a rise in price~perfect safety
What did the researchers propose?~a cold vault in the capital~a new market~a dam in the valley
How did the women respond?~politely but cautiously~angrily~with instant joy
Who was the most outspoken?~Umm Rabab~the younger researcher~the director
What mainly troubled her?~the licensing terms~the cold temperature~the distance only
What did she say a frozen seed cannot do?~learn or adapt~be counted~be stolen
What had her wheat been adjusting to?~drier winters~heavier floods~new insects
What did the younger researcher do?~took the concern to her superiors~argued loudly~ignored it
What was the risk for her?~to her own position~to her health~to her house
What did the new agreement ban?~exclusive licensing~growing wheat~sharing seeds
What did it require?~growing part of each sample locally~paying the women monthly~closing the vault
How does the writer view the future?~uncertain~guaranteed~hopeless
"Fiercely" means~بشدة~بهدوء~نادراً
"Wary" means~حذر~متحمس~متعب
"Outspoken" means~صريح في رأيه~خجول~متردد
"As such" in "did not object to the vault as such" means~in itself~for example~as a result
"To her credit" means~ويُحسب لها~على حسابها المالي~رغماً عنها
"Indefinitely" means~إلى أجل غير مسمى~بشكل غير مباشر~لمدة قصيرة`],
['The Last Interview',"Of all the interviews Professor Aziz granted, only the last is still quoted, chiefly because he spent it dismantling the theory on which his reputation rested. The young journalist had come prepared to flatter. She had barely begun when he informed her that a doctoral student, writing from a provincial university nobody had heard of, had found a flaw in his central argument. He had at first dismissed the letter; then he had reread it, with mounting irritation, until the irritation gave way to something he described as vertigo. Colleagues urged him to say nothing. The objection was technical, few would notice it, and he was, after all, eighty-two. Aziz found the last argument the least persuasive. Were he forty, he said, he might afford to be wrong for a while, confident of putting it right later; it was precisely because he had no later that the correction could not wait. Asked whether he regretted the decades spent on a mistaken idea, he appeared genuinely surprised. An error clearly stated, he replied, was something another person could climb. A vague truth offered no foothold at all.",
`Why is the last interview still quoted?~He attacked his own theory~He praised his colleagues~He refused to speak
What had the journalist planned to do?~flatter him~accuse him~sell him a book
Who found the flaw?~a doctoral student~a famous rival~the journalist
Where did the student study?~at a little-known university~at Aziz's own institute~abroad at a famous college
How did Aziz first treat the letter?~He dismissed it~He published it~He thanked the writer
What happened after rereading it?~Irritation turned into vertigo~He became proud~He threw it away
What did colleagues advise?~to stay silent~to confess at once~to sue the student
How old was Aziz?~eighty-two~forty~seventy-two
Which argument persuaded him least?~his old age~the student's youth~the theory's beauty
Why could the correction not wait?~He had little time left~The journal was closing~The student insisted
Did he regret the decades?~He was surprised by the idea~Yes, bitterly~He refused to answer
What can others do with a clear error?~build on it~hide it~copy it blindly
What is wrong with a vague truth?~It gives nothing to build on~It is always false~It is too easy to test
"Dismantling" means~تفكيك~تدعيم~تكرار
"Mounting" means~متزايد~متناقص~مفاجئ ثم زائل
"Vertigo" means~دوار~ارتياح~غيرة
"Foothold" means~موطئ قدم~أثر قديم~عقبة
"Were he forty" means~If he were forty~When he was forty~He is forty
"Chiefly" means~في المقام الأول~أحياناً~بالكاد
"She had barely begun when..." means~he spoke almost at once~she spoke for hours~she never started`]
];
