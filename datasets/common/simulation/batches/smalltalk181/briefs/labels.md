# smallTalk labels (28 December 2026)

Source of truth: `labels.json` (written by `work/make-labels.py`). Contract: `contract.md`.

Every line a visitor says has one natural place. Where two values were hard to tell apart they were joined: humour went into **surprise** (tone `playful` makes it a laugh), opinions and judgements into **agreement**, plain facts and answers to the assistant's questions into **interest**, fillers and notes on the drawing into **plain**. Acts name the reaction, chosen from what the visitor did; the visitor's feeling is the tone.

## act (17)

| act | meaning | examples | moves that go well after | GoEmotions |
| --- | --- | --- | --- | --- |
| greeting | The visitor says hello or opens with a social word. | Hello! / Good evening, hope you're well. | ask, more, back | GoEmotions: neutral |
| farewell | The visitor leaves or ends the session. | That's all for today, bye. / Right, I'm off home. | close, none | neutral |
| thanks | The visitor thanks the assistant. | Marvellous, thanks. / Thank you for bearing with me. | none, back, comment | gratitude |
| praise | The visitor praises the assistant or the drawing. | Nice drawing! / That looks much cleaner, well done. | back, comment, none | admiration, approval (of the assistant) |
| apology | The visitor says sorry (for a change of mind, a typo, a delay). | Sorry for the flip-flop. / I am so sorry, I mixed them up. | back, none, comment | remorse, embarrassment (towards the assistant) |
| complaint | The visitor is unhappy with the assistant or its work, or is rude to it. | That's not what I asked. / You are slow today. | back, none | annoyance, anger, disapproval (of the assistant) |
| good-news | The visitor tells something good that happened or that they are glad or proud of. | The whole class clapped. / I passed my driving test this morning. | more, ask, recall, comment, offer | joy, pride, excitement, relief, love |
| sympathy | The visitor tells something bad, sad or tiring that happened or is going on. | The kettle broke, again. / I was so tired that week. | comment, more, none, offer | sadness, disappointment, grief, annoyance at life, disgust |
| encouragement | The visitor faces something ahead that is hard or uncertain: an exam, a deadline, a first day. | Big presentation tomorrow and I'm not ready. / I start the new job on Monday. | more, comment, recall, offer | nervousness, fear, optimism, desire |
| interest | The visitor tells a plain fact about themselves or their world, or answers a question of the assistant; the reaction shows interest. | I'm a tailor. / There's a dog at number nine called Biscuit. | more, ask, recall, offer, comment | neutral, realization |
| agreement | The visitor gives an opinion or a judgement on the world that invites a nod. | Summers were longer then. / Now everything is an app. | comment, more, recall | approval, disapproval (of the world) |
| surprise | The visitor tells something odd, unexpected or funny; with tone playful the reaction laughs. | He thought they were weeds, can you imagine? / Our neighbour's cat is a thief. | more, comment, offer | surprise, amusement, confusion |
| about-assistant | The visitor asks or remarks about the assistant itself: what it is, where it lives, what it likes. | Is the weather any good where your servers are? / Do you ever get bored? | ask, more, back | curiosity (about the assistant) |
| musing | The visitor asks a big or idle question about life or people, wanting a light answer, not facts. | Do people ever really change? / Why would anyone build a boat and keep it inland? | more, ask, comment | curiosity, confusion |
| no-answer | The visitor asks for something the assistant does not give: advice on health, mind, money or business, facts it cannot know, or anything outside its work. | What should I take for this headache? / Should I sell my shares now? | back, more, ask | curiosity, caring |
| listen | The visitor announces they are about to tell something; the reaction invites them on. | Listen. / Let me tell you what happened at the market. | none, more | neutral |
| plain | Filler, a fragment, a note about the drawing that asks for nothing, or anything with no social weight. | ok so / That is the whole flow. | none, back, ask, more | neutral |

## tone (6)

| tone | meaning | examples | GoEmotions |
| --- | --- | --- | --- |
| cheerful | Happy, glad, proud, excited, relieved or warm. | Best summer ever. / I had a lovely time, to be honest. | joy, excitement, pride, gratitude, love, optimism, relief, admiration |
| neutral | Matter-of-fact, no clear feeling. | I'm a roofer, twenty years on slate. / The vote was postponed. | neutral, realization, approval |
| low | Sad, tired, disappointed, lonely or sorry. | I just lay there. / Nobody said thank you. | sadness, grief, disappointment, remorse, embarrassment |
| worried | Nervous, afraid, unsure or confused. | I don't know if I'll make it in time. / What if they say no? | nervousness, fear, confusion |
| annoyed | Irritated, angry or fed up. | Ugh, the coffee machine is broken again. / Typical. | annoyance, anger, disgust, disapproval |
| playful | Joking, teasing, ironic or amused. | The goats are always furious. / Fair and square, I promise! | amusement, surprise (light), curiosity (teasing) |

## move (8)

| move | meaning | examples |
| --- | --- | --- |
| ask | One question for one missing fact about the visitor (field given); never a known one. | By the way, what should I call you? / What do you do for a living? |
| more | One open question about the topic just told. | What happened next? / How did it go in the end? |
| comment | A short remark, no question; lets the visitor lead. | That sort of thing stays with you. / Some days are just like that. |
| recall | Ties the talk to a known fact (name, city, work, hobby, likes, goal), no question or one light one. | Not unlike a day in the life of a nurse, I imagine. / Is that near you in Leeds? |
| offer | Offers to sketch what was told, as a question. | Want me to sketch that? / Shall I draw it as a little picture? |
| back | Turns back to the drawing work, gently. | Shall we carry on with the board? / Ready for the next change whenever you are. |
| close | Ends the talk warmly. | Take care. / See you next time. |
| none | Nothing after the reaction. | (the reaction alone) / (the reaction alone) |

Choosing the move: answer first (the reaction), then at most one question or an offer. Do not end every reply with a question: after two questions in a row prefer comment, recall or none. ask only for a fact that is not known and fits the moment; offer after something that can be drawn (a story with steps, a place, a plan), and preferably after three replies of talk in a row.

## field (8, only with move ask)

| field | meaning | examples |
| --- | --- | --- |
| name | How the visitor wants to be called. | Name's Gary. / I'm Sam. |
| age | Age or stage of life. | I'm eleven. / Just turned forty. |
| city | Town, city or country where the visitor lives. | I live in Cluj. / We're out near Bristol. |
| work | Job, trade or studies. | I'm a night nurse. / I teach civics. |
| hobby | Something the visitor does for pleasure. | I keep bees. / Chess club on Thursdays. |
| likes | Something the visitor likes or loves (food, music, places, things). | I love jazz. / Anything with mango in it. |
| feeling | How the visitor feels now or lately. | Bit tired today. / Honestly, great. |
| goal | Something the visitor wants or plans to do. | I want to learn the violin. / Saving for a trip to Japan. |

## topic (46)

Sensitive topics (health, money, grief, harm) get fixed warm lines with no advice.

| topic | meaning | examples |
| --- | --- | --- |
| work | the job or trade itself, a day at work | Long night on ward six. / I'm back up the ladders now. |
| deadline | time pressure, things due, working late | The page must fit before lunch. / Finance needs it by the 30th. |
| meeting | meetings, presentations, reviews | The floor plan committee meets on Wednesday. / The vote was postponed. |
| colleagues | people at work: boss, team, clients | The manager didn't say a word. / My colleague mentioned it. |
| career | a new job, interview, promotion, leaving a job | I start the new job on Monday. / They offered me the team lead role. |
| school | studying, exams, lessons, teaching | I was going to say something about my exam. / For the constellation lesson. |
| family | parents, siblings, relatives | It was his grandfather's. / It's for my mum's birthday card. |
| children | kids, babies, raising them | My life right now is twins, twins and more twins. / Now close your eyes, sleepyhead. |
| love | partner, dating, marriage | We've been together ten years. / I have a date on Friday. |
| friends | friends and time with them | We got along fine after that. / My best friend is visiting. |
| neighbours | people next door, the street | The dog next door got loose at dawn. / Our neighbour's cat is a thief. |
| home | house or flat, moving, repairs, chores | Flat meeting update. / The kettle broke. |
| pets | the visitor's own animals | My cat sleeps on the keyboard. / We got a puppy. |
| animals | other animals, farm, wildlife, bees | Last June one hive swarmed. / The goats are always furious. |
| garden | plants, growing things | He thought they were weeds, can you imagine? / The tomatoes are finally red. |
| food | cooking, eating, drinks, coffee | Also the coffee machine is broken again. / I made soup for twelve. |
| weather | weather and seasons | Anyway it was a cold spring. / Storm Tuesday. |
| outdoors | walks, rivers, hills, the sea | The river rose overnight. / We walked up the hill at dawn. |
| travel | trips and holidays | Back from Lisbon yesterday. / We're going to the coast in May. |
| transport | commute, traffic, trains, cars | The train was late again. / Stuck in traffic for an hour. |
| sport | playing or watching sport, exercise | Nicest round I ever did. / We signed a young striker. |
| music | playing or listening to music | I wanted to learn the violin. / Nobody could play it. |
| screen | films, series, television | I cried a little, watching it. / We binged the whole series. |
| books | reading, writing, diaries | I keep a diary, did I tell you? / Halfway through the novel now. |
| games | board games, chess, video games, puzzles | Chess club final last night. / I finished the crossword. |
| art | drawing, painting, crafts, pottery | Last month the kiln cracked in the middle of firing. / I knit in the evenings. |
| tech | phones, computers, apps, gadgets | Now everything is an app. / My laptop died. |
| science | space, nature facts, how things work | Did you know octopuses have three hearts? / We watched the eclipse. |
| news | current events, politics, the town's news | The council closed the library. / Did you hear about the strike? |
| shopping | buying things, clothes, markets | Shoppers stayed away all week. / I finally bought a winter coat. |
| money | prices, bills, pay, savings (fixed warm lines, no advice) | Rent went up again. / We only license four. |
| health | illness, injury, doctors, body (fixed warm lines, no advice) | I've had a cold all week. / Blood everywhere. |
| grief | death, loss, mourning (fixed warm lines, no advice) | My grandmother passed last month. / We lost the old dog in spring. |
| harm | violence, danger, abuse, wishing harm (fixed warm lines, no advice) | Someone was attacked on our street. / I don't feel safe at home. |
| sleep | sleep, tiredness, nights | I was so tired that week. / Up at four again. |
| mood | feelings with no event: bored, lonely, restless | Do you ever just stare at the ceiling? / I just feel flat today. |
| celebration | birthdays, weddings, parties, holidays | Best wedding ever, honestly. / The school play happened last night. |
| memories | the past, childhood, how things were | Summers were longer then. / Do you remember the flood? |
| plans | weekend, future plans, wishes | Big plans for Saturday. / One day I'll open a bakery. |
| place | the town or country the visitor lives in | The market square is very noisy at night. / We're a small village. |
| language | words, languages, learning to speak one | I'm learning Spanish. / Is that even a word? |
| community | volunteering, charity, clubs, church | They donated a piano to the charity shop. / I help at the food bank. |
| day | how the day or week is going in general | A good day, all things considered. / Quarter past five and I'm still here. |
| assistant | the assistant itself | Is the weather any good where your servers are? / Are you a robot? |
| drawing | the board or the diagram, talked about without a request | The arrows are fine. / That is the whole flow. |
| other | none of the above | Why would anyone build a boat and keep it inland? / Nobody remembers why. |
