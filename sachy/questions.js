// Otázky z angličtiny. První číslo na řádku je obtížnost: 1 lehká, 2 střední, 3 těžká.
// Výběr:    obtížnost | téma | věta | správně | špatně | špatně | špatně | vysvětlení
// Doplnění: obtížnost | téma | věta (nápověda) | = přijímané odpovědi oddělené / | vysvětlení
const QUESTION_LINES = `
3|Inverze|Hardly ___ the house when it started to rain.|had we left|we had left|did we left|have we left|Po „hardly“ na začátku věty následuje inverze: had + podmět + příčestí minulé.
2|Inverze|Not until I got home ___ that I had lost my keys.|did I realise|I realised|I did realise|had I realise|Po „not until…“ se inverze objeví až v hlavní větě: did I realise.
3|Inverze|Under no circumstances ___ this door.|should you open|you should open|you must open|you open|Záporný výraz na začátku věty vyžaduje obrácený slovosled.
3|Inverze|No sooner had she sat down ___ the phone rang.|than|when|then|that|„No sooner“ se pojí s „than“, kdežto „hardly“ a „scarcely“ s „when“.
3|Inverze|Scarcely had the match begun ___ the lights went out.|when|than|that|until|„Scarcely“ se pojí s „when“. S „than“ se pojí „no sooner“.
3|Inverze|Only after the war ___ able to return home.|were they|they were|they had been|did they|„Only after…“ na začátku věty způsobuje inverzi: were they able.
3|Inverze|Little ___ what was waiting for him.|did he know|he knew|he did know|had he know|„Little“ na začátku má záporný význam (vůbec netušil), proto inverze s „did“.
3|Inverze|So ___ that nobody could hear the speaker.|loud was the music|the music was loud|was the music loud|loud the music was|„So“ + přídavné jméno na začátku věty: pak následuje sloveso a teprve potom podmět.
3|Inverze|Not only ___ late, but he also forgot the tickets.|did he arrive|he arrived|he did arrive|arrived he|Po „not only“ na začátku věty je inverze s pomocným slovesem.
3|Inverze|Rarely ___ such a beautiful performance.|have I seen|I have seen|I saw|did I saw|„Rarely“ na začátku věty vyžaduje inverzi: have I seen.
3|Inverze|Only when you leave home ___ how much you miss it.|do you realise|you realise|you do realise|realise you|Inverze je v hlavní větě, ne ve větě s „when“.
3|Inverze|On no account ___ told about the surprise.|must she be|she must be|must be she|she must|„On no account“ (v žádném případě) vyžaduje inverzi: must she be told.
3|Inverze|I don't like opera, and ___ my wife.|neither does|neither do|so does|neither is|Souhlas se záporem: neither + pomocné sloveso + podmět. „My wife“ je třetí osoba, tedy „does“.
3|Inverze|Such ___ his anger that he left without a word.|was|had|did|it was|„Such was his anger that…“ znamená: jeho hněv byl takový, že…
2|Podmínkové věty|If I ___ about the strike, I would have taken the car.|had known|would have known|knew|have known|Třetí kondicionál: if + předminulý čas, would have + příčestí. Po „if“ zde „would“ nepatří.
3|Podmínkové věty|If he had taken the doctor's advice then, he ___ healthy today.|would be|would have been|will be|had been|Smíšený kondicionál: minulá podmínka, přítomný následek (today).
3|Podmínkové věty|___ it not been for your help, I would have failed.|Had|If|Should|Were|Inverze místo „if“: Had it not been for… = If it had not been for…
3|Podmínkové věty|___ you need any assistance, please call this number.|Should|Would|Had|Were|„Should you need“ je formální podoba „if you (should) need“.
3|Podmínkové věty|Were I ___ the lottery, I would buy a yacht.|to win|won|win|winning|Formální druhý kondicionál: Were + podmět + to + infinitiv.
2|Podmínkové věty|You can borrow my car ___ you drive carefully.|provided that|unless|in case|otherwise|„Provided that“ znamená „pod podmínkou, že“.
2|Podmínkové věty|Take an umbrella ___ it rains later.|in case|unless|provided|as long as|„In case“ znamená „pro případ, že“: deštník si vezmete předem.
2|Podmínkové věty|I won't go to the party ___ you come with me.|unless|if|provided that|in case|„Unless“ = if not. Nepůjdu, pokud nepůjdeš se mnou.
3|Podmínkové věty|If it ___ for the seat belt, he would have been killed.|hadn't been|wasn't|wouldn't have been|hasn't been|Ustálená vazba o minulosti: if it hadn't been for… (nebýt…).
2|Podmínkové věty|If you ___ so fast yesterday, you wouldn't have got a fine.|hadn't been driving|wouldn't have been driving|haven't been driving|weren't drive|Nereálná minulost: předminulý čas průběhový. Po „if“ zde nepatří „would“.
3|Podmínkové věty|But for the rain, we ___ a lovely picnic last Sunday.|would have had|would have|will have had|had had|„But for“ = nebýt. Jde o minulost, tedy would have + příčestí: would have had.
3|Podmínkové věty|Supposing you ___ your job tomorrow, what would you do?|lost|will lose|would lose|have lost|„Supposing“ funguje jako „if“. Ve druhém kondicionálu po něm následuje minulý čas.
2|Přací věty|I wish I ___ more time to read these days.|had|have|would have|have had|Přání o přítomnosti: wish + minulý čas.
2|Přací věty|I wish you ___ that to her yesterday. She was very upset.|hadn't said|didn't say|wouldn't say|haven't said|Lítost nad minulostí: wish + předminulý čas.
2|Přací věty|I wish the neighbours ___ making so much noise. It's driving me mad!|would stop|will stop|had stopped|stop|„Wish + would“ vyjadřuje rozčilení a přání, aby někdo změnil chování.
3|Přací věty|It's high time we ___ home.|went|go|will go|have gone|Po „it's (high) time“ + podmět následuje minulý čas, i když mluvíme o přítomnosti.
2|Přací věty|I'd rather you ___ anyone about this.|didn't tell|don't tell|won't tell|not tell|„I'd rather“ + jiný podmět: následuje minulý čas.
2|Přací věty|I'd rather ___ at home tonight.|stay|to stay|staying|stayed|„I'd rather“ bez nového podmětu: následuje infinitiv bez „to“.
3|Přací věty|He talks as though he ___ everything, but he knows nothing.|knew|has known|will know|is knowing|„As though“ + minulý čas ukazuje, že to není pravda.
3|Přací věty|If only I ___ to my father when he was alive!|had listened|would listen|have listened|listen|„If only“ + předminulý čas vyjadřuje lítost nad minulostí.
3|Přací věty|I'd sooner you ___ the bill now rather than next week.|paid|pay|to pay|will pay|„I'd sooner“ funguje jako „I'd rather“: s jiným podmětem následuje minulý čas.
3|Konjunktiv|The doctor insisted that he ___ smoking immediately.|stop|stops|will stop|stopping|Po „insist that“ (žádat) je konjunktiv: základní tvar slovesa bez -s.
3|Konjunktiv|It is essential that every member ___ present at the meeting.|be|is being|will be|being|Po „it is essential that“ se používá konjunktiv: be.
3|Konjunktiv|I suggest that she ___ a lawyer.|see|to see|seeing|will see|„Suggest that“ + podmět + základní tvar (nebo should see). S infinitivem s „to“ se nepojí.
3|Konjunktiv|They demanded that the prisoners ___ released.|be|being|to be|will be|Konjunktiv v trpném rodě: demanded that they be released.
3|Konjunktiv|The committee recommended that the fee ___ increased.|not be|not to be|isn't be|won't|Zápor konjunktivu se tvoří jen pomocí „not“ před slovesem: not be increased.
2|Gerundium a infinitiv|I regret ___ you that your application has been rejected.|to inform|informing|inform|to have informing|„Regret to inform“ = s lítostí oznamuji. „Regret doing“ = lituji něčeho, co jsem udělal.
2|Gerundium a infinitiv|I'll never forget ___ the Queen in 1965.|meeting|to meet|meet|to have been met|„Forget doing“ = zapomenout na zážitek. „Forget to do“ = zapomenout něco udělat.
2|Gerundium a infinitiv|He stopped ___ a cigarette because he needed a break from work.|to smoke|smoking|smoke|for smoking|„Stop to do“ = zastavit se, aby něco udělal. „Stop doing“ = přestat s tím.
2|Gerundium a infinitiv|She is used to ___ up early.|getting|get|got|have got|„Be used to“ (být zvyklý) + gerundium. „To“ je zde předložka.
2|Gerundium a infinitiv|There's no point ___ about it now.|in worrying|to worry|worry|of worrying|Ustálená vazba: there's no point in + gerundium.
3|Gerundium a infinitiv|It's no use ___ over spilt milk.|crying|to crying|cry|for crying|„It's no use“ + gerundium. Celé přísloví: nemá cenu plakat nad rozlitým mlékem.
2|Gerundium a infinitiv|I look forward to ___ from you.|hearing|hear|be hearing|have heard|V „look forward to“ je „to“ předložka, proto gerundium.
2|Gerundium a infinitiv|They made him ___ the whole report again.|write|to write|writing|wrote|„Make somebody do“ má v činném rodě infinitiv bez „to“.
3|Gerundium a infinitiv|He was made ___ the whole report again.|to write|write|writing|written|V trpném rodě má „make“ infinitiv s „to“: was made to write.
3|Gerundium a infinitiv|She denied ___ the money.|having taken|to take|to have taken|take|„Deny“ se pojí s gerundiem. „Having taken“ zdůrazňuje, že šlo o dřívější děj.
2|Gerundium a infinitiv|I can't help ___ sorry for him.|feeling|to feel|feel|felt|„Can't help“ + gerundium = nemohu si pomoct a musím.
3|Gerundium a infinitiv|He objected to ___ like a child.|being treated|be treated|have treated|treat|„Object to“ + gerundium, zde v trpném rodě: being treated.
3|Gerundium a infinitiv|The garden needs ___.|watering|to water|water|being water|„Need“ + gerundium má trpný význam: je třeba ji zalít (= needs to be watered).
2|Gerundium a infinitiv|You had better ___ a doctor.|see|to see|seeing|saw|„Had better“ + infinitiv bez „to“.
3|Gerundium a infinitiv|He is said ___ a fortune when he was young.|to have made|to make|having made|that he made|Minulý děj po „is said“: perfektní infinitiv to have made.
3|Gerundium a infinitiv|She pretended ___ when her mother opened the door.|to be sleeping|sleeping|being asleep|sleep|„Pretend“ se pojí s infinitivem. Průběhový tvar: předstírala, že právě spí.
2|Gerundium a infinitiv|We narrowly avoided ___ an accident.|having|to have|have|to having|„Avoid“ se pojí s gerundiem.
3|Gerundium a infinitiv|I remember ___ the letter. I put it in the red box outside the bank.|posting|to post|post|to have posting|„Remember doing“ = pamatuji si, že jsem to udělal. „Remember to do“ = nezapomenout udělat.
2|Časy|By the time we arrived, the film ___.|had already started|has already started|already starts|would already start|Děj, který předcházel jinému minulému ději, je v předminulém čase.
3|Časy|By next June I ___ here for forty years.|will have been living|will be living|have been living|am living|„By next June“ + délka trvání: předbudoucí čas průběhový.
2|Časy|This is the first time I ___ sushi.|have eaten|am eating|eat|had eaten|„This is the first time“ + předpřítomný čas.
3|Časy|It was the third time he ___ his keys that week.|had lost|has lost|loses|was losing|„It was the third time“ + předminulý čas.
2|Časy|I'll call you as soon as I ___ any news.|have|will have|would have|am having|V časových větách po „as soon as“ se nepoužívá „will“.
2|Časy|She was exhausted because she ___ all day.|had been working|has been working|works|is working|Děj, který probíhal až do určité chvíle v minulosti: předminulý čas průběhový.
2|Časy|When I was a child, we ___ to the seaside every summer.|would go|had gone|have gone|were gone|„Would“ může vyjadřovat opakovaný děj v minulosti (= used to go).
2|Časy|He ___ in London since 1998.|has lived|lives|lived|is living|„Since“ + počátek děje, který stále trvá: předpřítomný čas.
2|Časy|Don't phone at eight. We ___ dinner then.|will be having|will have had|would have|had been having|Děj, který bude v určitou chvíli budoucnosti probíhat: budoucí čas průběhový.
2|Časy|You're always ___ your glasses! Have you looked on your head?|losing|lose|lost|to lose|„Always“ + průběhový čas vyjadřuje podráždění nad zvykem.
3|Časy|The Prime Minister ___ Paris next week, according to the official programme.|is to visit|is to visiting|was to visiting|visited|„Be to“ + infinitiv oznamuje oficiálně naplánovanou událost.
2|Časy|I was about ___ when the doorbell rang.|to leave|leaving|leave|to leaving|„Be about to“ + infinitiv = právě se chystat něco udělat.
2|Modální slovesa|She ___ have left already. Her coat is still here.|can't|mustn't|needn't|don't|Jistota, že se něco nestalo: can't have + příčestí. „Mustn't have“ se v tomto smyslu běžně nepoužívá.
2|Modální slovesa|The ground is wet. It ___ have rained during the night.|must|can|should|need|Logický závěr o minulosti: must have + příčestí.
2|Modální slovesa|You ___ have bought milk. We already had plenty.|needn't|mustn't|can't|couldn't|„Needn't have done“ = udělal jsi to, ale nebylo to nutné.
2|Modální slovesa|You ___ have told me earlier! Now it's too late.|should|must|need|would|„Should have done“ = měl jsi to udělat, ale neudělal jsi to.
1|Modální slovesa|You ___ smoke in here. It's strictly forbidden.|mustn't|don't have to|needn't|wouldn't|„Mustn't“ = nesmíš. „Don't have to“ a „needn't“ = nemusíš.
3|Modální slovesa|After hours of climbing, we ___ reach the summit.|were able to|could|can|might|O jednom konkrétním úspěchu v minulosti se říká „were able to“, ne „could“.
3|Modální slovesa|You may as well ___ the truth. Everyone knows it already.|tell|to tell|telling|told|„May as well“ + infinitiv bez „to“ = klidně můžeš.
3|Modální slovesa|He dared not ___ a word.|say|to say|saying|said|„Dare“ jako modální sloveso (dared not) + infinitiv bez „to“.
2|Modální slovesa|She ought ___ apologised.|to have|have|having|to|„Ought“ se vždy pojí s „to“: ought to have apologised.
3|Modální slovesa|You ___ have been killed, crossing the road like that!|could|must|can|should|„Could have“ = mohlo se stát, ale nestalo.
2|Trpný rod|My car ___ at the moment, so I came by bus.|is being repaired|is repairing|has repaired|is been repaired|Trpný rod v průběhovém čase: is being + příčestí.
2|Trpný rod|I'm going to ___ tomorrow.|have my hair cut|have cut my hair|have my hair cutting|let my hair to cut|„Have something done“ = nechat si něco udělat.
3|Trpný rod|She had her handbag ___ on the underground.|stolen|stole|steal|to steal|„Have something done“ se používá i o nepříjemnosti, která nás potkala.
3|Trpný rod|The president is believed ___ seriously ill at present.|to be|being|be|that he is|„Is believed“ + infinitiv s „to“: věří se, že je.
2|Trpný rod|There ___ to be a castle on this hill, but it was destroyed.|used|is used|was used|use|„There used to be“ = kdysi tu býval.
3|Trpný rod|I got my brother ___ the computer.|to fix|fix|that he fixed|fixed|„Get somebody to do“ (přimět někoho) má infinitiv s „to“.
3|Trpný rod|I had the plumber ___ the boiler.|check|to check|checked|to checking|„Have somebody do“ (nechat někoho něco udělat) má infinitiv bez „to“.
3|Trpný rod|The bridge ___ by the time the king arrives next month.|will have been completed|will have completed|has completed|will be completing|Předbudoucí čas v trpném rodě: will have been + příčestí.
2|Nepřímá řeč|He asked me where ___.|I lived|did I live|do I live|lived I|V nepřímé otázce je normální slovosled a čas se posouvá do minulosti.
2|Nepřímá řeč|Could you tell me what time ___?|the train leaves|does the train leave|leaves the train|the train does leave|Po zdvořilém úvodu „Could you tell me“ už není otázkový slovosled.
2|Nepřímá řeč|She accused him ___ her purse.|of stealing|for stealing|to steal|that he stole|„Accuse somebody of doing something“.
2|Nepřímá řeč|He apologised ___ late.|for being|to be|that he is|of being|„Apologise for“ + gerundium.
2|Nepřímá řeč|The policeman told us ___ the building.|not to enter|don't enter|to not entering|not enter|Nepřímý zákaz: tell somebody not to do something.
2|Nepřímá řeč|She congratulated me ___ my exam.|on passing|for pass|to passing|that I passed|„Congratulate somebody on doing something“.
2|Nepřímá řeč|He warned me ___ the dog.|not to touch|don't touch|to not touching|not touching|„Warn somebody not to do something“.
3|Nepřímá řeč|I don't know ___ or stay.|whether to go|if to go|that to go|to go|Před infinitivem s „to“ lze použít „whether“, ale ne „if“.
2|Vztažné věty|The man ___ car was stolen called the police.|whose|who's|which|whom|„Whose“ vyjadřuje přivlastnění. „Who's“ = who is / who has.
2|Vztažné věty|He passed the exam, ___ surprised everyone.|which|what|that|it|„Which“ po čárce odkazuje na celou předchozí větu. „That“ po čárce být nemůže.
2|Vztažné věty|She has three sons, all of ___ are doctors.|whom|who|them|which|Po předložce se o lidech používá „whom“: all of whom.
2|Vztažné věty|___ I need is a good night's sleep.|What|That|Which|It|„What“ = to, co. Uvozuje vytýkací konstrukci.
3|Vztažné věty|The person to ___ I spoke was very helpful.|whom|who|that|which|Bezprostředně po předložce stojí „whom“, nikoli „who“ ani „that“.
3|Vztažné věty|It was in 1969 ___ man first walked on the Moon.|that|what|which|where|Vytýkací věta „It was … that …“ zdůrazňuje časový údaj.
2|Vztažné věty|Is that the reason ___ you were so angry?|why|which|because|what|„The reason why“ = důvod, proč.
3|Vztažné věty|He gave me two books, neither of ___ I have read.|which|them|that|what|„Neither of which“ uvozuje vztažnou větu o věcech.
3|Vztažné věty|Anyone ___ the last train will have to take a taxi.|missing|misses|missed|to missing|Zkrácená vztažná věta: anyone missing = anyone who misses.
2|Příčestí|___ all his money, he had to walk home.|Having spent|Having been spent|Spent|To spend|„Having + příčestí“ ukazuje, že děj předcházel ději hlavní věty.
3|Příčestí|___ from the air, the island looks like a heart.|Seen|Seeing|Having seen|To see|Ostrov je viděn, proto příčestí s trpným významem: Seen from the air.
3|Příčestí|Not ___ what to say, she remained silent.|knowing|known|know|to know|Přítomné příčestí vyjadřuje důvod: protože nevěděla.
3|Příčestí|With his leg ___, he couldn't play in the final.|broken|breaking|broke|to break|„With“ + podstatné jméno + příčestí minulé popisuje stav.
3|Příčestí|All things ___, it was a success.|considered|considering|consider|to consider|Ustálené spojení „all things considered“ = když se to vezme kolem a kolem.
1|Příčestí|The lecture was so ___ that half the audience fell asleep.|boring|bored|bore|boredom|„Boring“ = nudný. „Bored“ = znuděný.
2|Předložky|She insisted ___ paying for the meal.|on|for|in|at|„Insist on“ + gerundium.
3|Předložky|He was charged ___ murder.|with|of|for|by|„Charge with“, ale „accuse of“.
1|Předložky|I'm not very keen ___ jazz.|on|of|about|for|„Be keen on“ = mít v oblibě.
2|Předložky|The success of the plan depends ___ the weather.|on|of|from|at|„Depend on“. Pozor na české „záviset na“ a chybné „depend of“.
1|Předložky|She is married ___ a famous chess player.|to|with|for|by|„Be married to“, i když česky řekneme „s“.
2|Předložky|He succeeded ___ beating the grandmaster.|in|to|at|with|„Succeed in“ + gerundium.
2|Předložky|There has been a sharp rise ___ prices.|in|of|on|at|„A rise in prices“ = růst cen.
1|Předložky|The room was full ___ smoke.|of|with|by|from|„Full of“, ale „filled with“.
1|Předložky|I prefer tea ___ coffee.|to|than|from|over than|„Prefer one thing to another“, ne „than“.
2|Předložky|The report must be finished ___ Friday at the latest.|by|until|till|to|„By“ = nejpozději do. „Until“ = po celou dobu až do.
3|Předložky|He is capable ___ much better work.|of|to|for|in|„Capable of“ = schopný něčeho.
2|Předložky|She prevented him ___ making a terrible mistake.|from|of|to|against|„Prevent somebody from doing something“.
3|Předložky|___ spite of the cold, they went swimming.|In|Despite|Although|With|„In spite of“, ale „despite“ bez „of“.
1|Členy|He plays ___ piano beautifully, but he has never played football.|the|a|an|some|U hudebních nástrojů bývá „the“. U sportů člen není.
3|Členy|___ rich should help the poor.|The|A|Some of|Every|„The“ + přídavné jméno označuje celou skupinu lidí: the rich = bohatí.
1|Členy|She is ___ honest woman.|an|a|some|one|„Honest“ začíná ve výslovnosti samohláskou (h se nečte), proto „an“.
2|Členy|He studied at ___ university in Scotland.|a|an|some of|one of|„University“ začíná ve výslovnosti souhláskou /j/, proto „a“.
2|Členy|What ___ terrible weather we're having!|(no article)|a|the|one|„Weather“ je nepočitatelné, proto bez členu: What terrible weather!
2|Členy|Could you give me ___ about the flight?|some information|an information|some informations|informations|„Information“ je nepočitatelné. Nemá množné číslo ani neurčitý člen.
2|Členy|The more you practise, ___ you become.|the better|better|the best|the more good|„The“ + druhý stupeň, „the“ + druhý stupeň = čím…, tím…
3|Množství a shoda|Neither of the answers ___ correct.|is|be|being|have been|„Neither of“ má ve spisovné angličtině sloveso v jednotném čísle.
2|Množství a shoda|There were ___ people at the concert than we expected.|fewer|less|few|little|S počitatelnými podstatnými jmény patří „fewer“, s nepočitatelnými „less“.
2|Množství a shoda|The police ___ looking for a tall man with a beard.|are|is|was|has been|„The police“ se v angličtině pojí se slovesem v množném čísle.
2|Množství a shoda|The number of tourists ___ rising every year.|is|are|have been|were|„The number of“ + jednotné číslo. „A number of“ + množné číslo.
3|Množství a shoda|We have ___ time left, so we needn't hurry.|a little|little|a few|few|„A little“ = trochu, dost. „Little“ = málo, skoro nic. „Few“ patří k počitatelným.
2|Množství a shoda|Each of the players ___ a different style.|has|have|are having|having|„Each of“ + sloveso v jednotném čísle.
2|Množství a shoda|Mathematics ___ my favourite subject at school.|was|were|are|have been|Názvy oborů na -ics mají sloveso v jednotném čísle.
3|Množství a shoda|Ten thousand pounds ___ a lot of money.|is|are|have|were|Částka chápaná jako celek má sloveso v jednotném čísle.
2|Srovnávání|This is ___ the best game I have ever played.|by far|very|much more|so|„By far“ zesiluje třetí stupeň: zdaleka nejlepší.
2|Srovnávání|He isn't ___ as he used to be.|as strong|so stronger|stronger|the strongest|Srovnání: (not) as + první stupeň + as.
2|Srovnávání|I have never seen ___ interesting game.|such an|so|such|so an|„Such“ + člen + přídavné jméno + podstatné jméno.
3|Srovnávání|It was ___ difficult a question that nobody could answer it.|so|such|too|very|Formální pořadí: so + přídavné jméno + a + podstatné jméno.
2|Srovnávání|The film was ___ better than the book.|far|very|more|so|Druhý stupeň zesiluje „far“, „much“ nebo „a lot“, ne „very“.
1|Spojky|___ he was tired, he finished the game.|Although|Despite|In spite of|However|„Although“ + celá věta. „Despite“ a „in spite of“ + podstatné jméno nebo gerundium.
2|Spojky|___ being the favourite, she lost in the first round.|Despite|In spite|Even|However|„Despite“ + gerundium.
2|Spojky|___ hard he tried, he couldn't open the jar.|However|Whatever|Although|Despite|„However“ + přídavné jméno nebo příslovce = jakkoli, ať sebevíc.
1|Spojky|I'll lend you the money ___ you pay me back by Friday.|as long as|unless|in case|as far as|„As long as“ = pokud, pod podmínkou že.
2|Spojky|He spoke quietly ___ wake the baby.|so as not to|so that not|for not to|not for|Účel v záporu: so as not to / in order not to + infinitiv.
2|Spojky|He left early ___ he wouldn't miss the train.|so that|in order to|so as to|for|„So that“ + podmět + sloveso. „In order to“ a „so as to“ + infinitiv.
3|Spojky|Try ___ he might, he couldn't solve the puzzle.|as|however|though that|so|„Try as he might“ = ať se snažil sebevíc.
2|Dovětky a tázací fráze|Let's play another game, ___?|shall we|will we|do we|don't we|Po „Let's“ je dovětek vždy „shall we?“
3|Dovětky a tázací fráze|I'm right, ___?|aren't I|am not I|isn't I|don't I|Dovětek k „I am“ je „aren't I?“
3|Dovětky a tázací fráze|Nobody called, ___?|did they|didn't they|did he not|didn't he|„Nobody“ je zápor, proto kladný dovětek, a to se zájmenem „they“.
3|Dovětky a tázací fráze|He hardly ever smiles, ___?|does he|doesn't he|is he|isn't he|„Hardly ever“ má záporný význam, proto kladný dovětek.
3|Dovětky a tázací fráze|You'd better go now, ___?|hadn't you|wouldn't you|didn't you|don't you|„You'd better“ = you had better, proto „hadn't you?“
2|Dovětky a tázací fráze|She used to live here, ___?|didn't she|wasn't she|usedn't she|hadn't she|„Used to“ je minulý čas, dovětek se tvoří pomocí „didn't“.
2|Frázová slovesa|We had to ___ the meeting until Monday.|put off|put out|put up|put on|„Put off“ = odložit. „Put out“ = uhasit, „put on“ = obléknout si.
3|Frázová slovesa|I can't ___ his rudeness any longer.|put up with|come up with|keep up with|get away with|„Put up with“ = snášet. „Come up with“ = přijít s nápadem.
3|Frázová slovesa|She ___ her grandmother. They have the same eyes.|takes after|looks after|takes over|goes after|„Take after“ = být po někom. „Look after“ = starat se o.
2|Frázová slovesa|We've ___ sugar. Could you buy some?|run out of|run away from|run into|run over|„Run out of“ = spotřebovat, už nemít.
3|Frázová slovesa|They ___ the offer because the salary was too low.|turned down|turned up|turned into|turned on|„Turn down“ = odmítnout. „Turn up“ = objevit se.
2|Frázová slovesa|The company has decided to ___ ten new employees.|take on|take off|take after|take down|„Take on“ = přijmout do práce.
2|Frázová slovesa|It took him months to ___ the flu.|get over|get by|get along|get at|„Get over“ = zotavit se z něčeho.
2|Záludná slova|Please ___ your hand if you know the answer.|raise|rise|arise|rose|„Raise“ má předmět (zvednout něco). „Rise“ je bez předmětu (stoupat).
3|Záludná slova|She ___ on the sofa all afternoon yesterday.|lay|laid|lied|lain|„Lie, lay, lain“ = ležet. „Lay, laid, laid“ = položit.
2|Záludná slova|The new law will ___ all small businesses.|affect|effect|infect|affection|„Affect“ je sloveso (ovlivnit). „Effect“ je obvykle podstatné jméno (účinek).
2|Záludná slova|He gave me some useful ___.|advice|advise|advices|an advice|„Advice“ je nepočitatelné podstatné jméno. „Advise“ je sloveso.
2|Záludná slova|I ___ him to play the Sicilian Defence.|advised|adviced|suggested|said|„Advise somebody to do“. „Suggest“ takovou vazbu nemá.
2|Záludná slova|He worked ___ all his life.|hard|hardly|hardy|hardness|„Hard“ = tvrdě. „Hardly“ = sotva.
2|Záludná slova|The two sisters look ___.|alike|like|similarly|as|„Look alike“ = vypadat podobně. „Like“ by potřebovalo předmět.
3|Inverze|Never before ___ I seen such a clever move. (doplňte jedno slovo)|=have/had|„Never before“ na začátku věty vyžaduje inverzi: have I seen, ve vyprávění o minulosti had I seen.
2|Podmínkové věty|If I ___ (be) you, I would sacrifice the bishop.|=were/was|„If I were you“ = být tebou. V hovorové řeči se vyskytuje i „was“.
2|Podmínkové věty|If she had studied harder, she would have ___ (pass) the exam.|=passed|Třetí kondicionál: would have + příčestí minulé.
2|Podmínkové věty|I would have called you if I ___ (have) your number with me yesterday. (doplňte dvě slova)|=had had/'d had|Třetí kondicionál: if I had had. První „had“ je pomocné, druhé významové.
2|Gerundium a infinitiv|I'm not used to ___ (drive) on the left.|=driving|„Be used to“ + gerundium: být zvyklý.
2|Gerundium a infinitiv|Would you mind ___ (open) the window?|=opening|„Would you mind“ + gerundium.
2|Gerundium a infinitiv|This book is worth ___ (read).|=reading|„Be worth“ + gerundium = stojí za přečtení.
2|Gerundium a infinitiv|He left the room without ___ (say) goodbye.|=saying|Po předložce (without) následuje gerundium.
2|Gerundium a infinitiv|She has difficulty ___ (hear) in noisy rooms.|=hearing/in hearing|„Have difficulty (in)“ + gerundium.
2|Časy|When we got to the station, the train ___ already ___ (leave). (doplňte obě slova)|=had left|Vlak odjel dříve, než jsme přišli: předminulý čas had left.
2|Časy|How long ___ you ___ (know) each other? You seem like old friends. (doplňte obě slova)|=have known|Stav, který trvá dodnes: předpřítomný čas prostý. „Know“ průběhový tvar nemá.
2|Přací věty|I wish I ___ (can) play chess like Kasparov.|=could|Přání o přítomnosti: wish + minulý tvar, tedy „could“.
2|Přací věty|It's time you ___ (learn) to cook, son.|=learnt/learned|„It's time“ + podmět + minulý čas.
1|Trpný rod|This castle was ___ (build) in the 14th century.|=built|Nepravidelné sloveso: build, built, built.
2|Trpný rod|The documents must be ___ (sign) before noon.|=signed|Trpný rod po modálním slovese: must be + příčestí minulé.
2|Trpný rod|I need to have my eyes ___ (test).|=tested|„Have something done“ + příčestí minulé: nechat si vyšetřit zrak.
2|Nepravidelná slovesa|The coat was ___ (tear) in several places.|=torn|Tear, tore, torn = roztrhnout.
3|Nepravidelná slovesa|He has ___ (forbid) his children to go there.|=forbidden|Forbid, forbade, forbidden = zakázat.
2|Nepravidelná slovesa|The thief had ___ (hide) the jewels under the floor.|=hidden|Hide, hid, hidden = schovat.
2|Nepravidelná slovesa|The sun had already ___ (rise) when we set off.|=risen|Rise, rose, risen = vyjít, stoupat.
3|Nepravidelná slovesa|She has ___ (swim) across the Channel twice.|=swum|Swim, swam, swum = plavat.
2|Nepravidelná slovesa|The lake has ___ (freeze) over.|=frozen|Freeze, froze, frozen = zamrznout.
3|Nepravidelná slovesa|He ___ (shake) hands with his opponent and left.|=shook|Shake, shook, shaken. Minulý čas je „shook“.
3|Nepravidelná slovesa|The ship ___ (sink) in 1912.|=sank/sunk|Sink, sank, sunk. Spisovný minulý čas je „sank“.
2|Tvoření slov|His ___ (behave) at the party was unacceptable.|=behaviour/behavior|Podstatné jméno od „behave“ je „behaviour“ (americky behavior).
1|Tvoření slov|You need a lot of ___ (patient) to play chess.|=patience|Podstatné jméno od „patient“ (trpělivý) je „patience“.
2|Tvoření slov|The ___ (long) of the river is 430 kilometres.|=length|Long – length, strong – strength, wide – width.
3|Tvoření slov|The answer was completely ___ (expect). Nobody had seen it coming.|=unexpected|Záporná předpona „un-“ a koncovka „-ed“: nečekaný.
2|Tvoření slov|It is ___ (legal) to park here. You will get a fine.|=illegal|Před „l“ se zápor tvoří předponou „il-“: illegal, illogical.
2|Tvoření slov|She has a wide ___ (know) of history.|=knowledge|Podstatné jméno od „know“ je „knowledge“.
2|Předložky|He apologised ___ breaking the vase. (doplňte předložku)|=for|„Apologise for“ + gerundium.
1|Předložky|She is very good ___ solving puzzles. (doplňte předložku)|=at|„Good at“ + gerundium = být v něčem dobrý.
2|Předložky|He insisted ___ seeing the manager. (doplňte předložku)|=on/upon|„Insist on“, formálněji „insist upon“.
1|Předložky|Who does this umbrella belong ___? (doplňte předložku)|=to|„Belong to“. Předložka v otázce stojí na konci.
3|Inverze|Seldom ___ such generosity.|do we see|we see|we do see|see we|„Seldom“ (zřídka) na začátku věty vyžaduje inverzi: do we see.
3|Inverze|At no time ___ in any danger.|were the passengers|the passengers were|the passengers had been|did the passengers|„At no time“ má záporný význam, proto inverze: were the passengers.
2|Inverze|In no way ___ responsible for the accident.|was the driver|the driver was|did the driver|the driver were|„In no way“ (nijak) na začátku věty: inverze.
3|Inverze|Only then ___ what she had meant.|did I understand|I understood|I did understand|had I understand|„Only then“ na začátku věty: did + podmět + infinitiv bez „to“.
3|Inverze|Only by working together ___ this problem.|can we solve|we can solve|we solve|can solve we|„Only by…“ na začátku věty způsobuje inverzi v hlavní větě.
2|Inverze|Not a single word ___ during the whole dinner.|did he say|he said|he did say|said he did|Zdůrazněný záporný předmět na začátku věty: následuje inverze.
3|Inverze|Nowhere ___ such friendly people as in this village.|have I met|I have met|I met|have met I|„Nowhere“ na začátku věty vyžaduje inverzi.
3|Inverze|Not since my childhood ___ so much snow.|have I seen|I have seen|I saw|did I saw|„Not since…“ + předpřítomný čas s inverzí.
1|Inverze|Here ___ the bus! Hurry up!|comes|does come|is come|come|Po „here“ a „there“ stojí sloveso před podstatným jménem: Here comes the bus.
2|Inverze|"I can't swim." "___"|Nor can I.|Nor I can.|So can't I.|Neither I can.|Souhlas se záporem: nor/neither + pomocné sloveso + podmět.
2|Inverze|"I've finished." "___"|So have I.|So I did.|So did I have.|Neither have I.|Souhlas s kladnou větou: so + pomocné sloveso + podmět.
3|Inverze|Had I ___ the truth, I would have acted differently.|known|know|knew|knowing|Had I known = If I had known. Po „had“ stojí příčestí minulé.
3|Inverze|Barely had we sat down to dinner ___ the telephone rang.|when|than|that|then|„Barely“ se stejně jako „hardly“ a „scarcely“ pojí s „when“.
1|Podmínkové věty|If you heat ice, it ___.|melts|would melt|melted|is melting|Nultý kondicionál pro obecné pravdy: v obou větách přítomný čas.
2|Podmínkové věty|If I were taller, I ___ a basketball player.|would be|will be|would have be|am|Druhý kondicionál: if + minulý čas, would + infinitiv.
2|Podmínkové věty|If she ___ me earlier, I could have helped her.|had asked|asked|would have asked|has asked|Nereálná minulost: v části s „if“ je předminulý čas.
3|Podmínkové věty|If he weren't so lazy, he ___ the exam last month.|would have passed|would pass|will have passed|had passed|Smíšený kondicionál: trvalá vlastnost (weren't) a minulý následek (would have passed).
3|Podmínkové věty|If I hadn't missed the train, I ___ in Paris now.|would be|would have been|will be|had been|Smíšený kondicionál: minulá podmínka, přítomný následek (now).
2|Podmínkové věty|Even if he ___ me, I wouldn't marry him.|asked|will ask|asks|would ask|„Even if“ (i kdyby) ve druhém kondicionálu: minulý čas.
2|Podmínkové věty|I'll stay here ___ it stops raining.|until|during|by|to|„Until“ + věta = až do doby, než. „By“ = nejpozději do.
1|Podmínkové věty|Study hard; ___, you will fail.|otherwise|unless|if not so|in case|„Otherwise“ = jinak. Spojuje dvě samostatné věty.
2|Podmínkové věty|___ I known you were coming, I would have baked a cake.|Had|If|Have|Would|Inverze místo „if“: Had I known = If I had known.
2|Podmínkové věty|If you should ___ your mind, let me know.|change|changed|to change|changing|„If you should“ + infinitiv bez „to“ = kdybyste náhodou.
2|Podmínkové věty|If only it ___ raining! We could go out.|would stop|will stop|stops|has stopped|„If only“ + would vyjadřuje přání, aby se něco změnilo.
2|Podmínkové věty|What would you have done if you ___ in my place yesterday?|had been|were being|would have been|have been|Třetí kondicionál: if + předminulý čas.
3|Podmínkové věty|You can go out ___ you are back by ten.|on condition that|in case|unless|so as|„On condition that“ = pod podmínkou, že.
1|Podmínkové věty|If the weather ___ fine tomorrow, we'll have lunch in the garden.|is|will be|would be|were being|První kondicionál: po „if“ přítomný čas, i když jde o budoucnost.
2|Přací věty|I wish I ___ taller.|were|am|will be|have been|Přání o přítomnosti: wish + were (hovorově was).
2|Přací věty|She wishes she ___ so much at the party last night.|hadn't eaten|didn't eat|wouldn't eat|hasn't eaten|Lítost nad minulostí: wish + předminulý čas.
2|Přací věty|I wish it ___ snow for Christmas. I love a white garden!|would|will|did have|had|Přání, aby se něco stalo: wish + would + infinitiv.
2|Přací věty|Isn't it about time you ___ your room?|tidied|tidy|have tidied|will tidy|„It's about time“ + podmět + minulý čas.
2|Přací věty|Would you rather I ___ later?|came|coming|will come|had to come|„Would rather“ s jiným podmětem: minulý čas.
3|Přací věty|I'd rather you ___ that. Now everybody knows.|hadn't said|don't say|haven't said|not said|O minulosti: would rather + jiný podmět + předminulý čas.
2|Přací věty|He'd rather ___ than apologise.|leave|to leave|leaving|left|„Would rather“ + infinitiv bez „to“ … than + infinitiv bez „to“.
3|Přací věty|She behaves as if she ___ the owner. In fact, she is only a guest.|were|has been|will be|would be being|„As if“ + were vyjadřuje, že to není skutečnost.
3|Přací věty|Suppose you ___ a million pounds. What would you do first?|won|will win|would win|have won|„Suppose“ + minulý čas pro nereálnou představu.
3|Konjunktiv|It is vital that he ___ the medicine every day.|take|takes to|taking|took to|„It is vital that“ + podmět + základní tvar slovesa.
3|Konjunktiv|The judge ordered that the documents ___ destroyed.|be|to be|being|will be|„Order that“ + konjunktiv: be destroyed.
3|Konjunktiv|He requested that nobody ___ told about it.|be|is being|to be|being|„Request that“ + konjunktiv.
2|Konjunktiv|God ___ the King!|save|is saving|to save|saved|Ustálené přání v konjunktivu: God save the King.
3|Konjunktiv|Long ___ the bride and groom!|live|lives|living|to live|Ustálené přání: Long live…! (Ať žijí…!)
3|Konjunktiv|If need ___, we can sleep in the car.|be|is|being|will|Ustálené spojení „if need be“ = bude-li třeba.
3|Konjunktiv|I recommend that he ___ to a specialist.|speak|to speak|speaking|is speaking|„Recommend that“ + podmět + základní tvar (nebo should speak).
3|Konjunktiv|She proposed that the meeting ___ postponed.|be|to be|being|will be|„Propose that“ + konjunktiv v trpném rodě.
2|Gerundium a infinitiv|He admitted ___ the window.|breaking|to break|break|broke|„Admit“ + gerundium (možné je i „admit to breaking“).
1|Gerundium a infinitiv|She refused ___ my question.|to answer|answering|answer|to answering|„Refuse“ + infinitiv s „to“.
2|Gerundium a infinitiv|Have you considered ___ to the countryside?|moving|to move|move|to moving|„Consider“ + gerundium = uvažovat o.
1|Gerundium a infinitiv|I can't afford ___ a new car.|to buy|buying|buy|for buying|„Can't afford“ + infinitiv s „to“.
2|Gerundium a infinitiv|He suggested ___ a taxi.|taking|to take|take|to taking|„Suggest“ + gerundium, nikdy ne infinitiv s „to“.
2|Gerundium a infinitiv|They risk ___ everything.|losing|to lose|lose|to losing|„Risk“ + gerundium.
2|Gerundium a infinitiv|She managed ___ the last train.|to catch|catching|catch|in catching|„Manage“ + infinitiv s „to“ = podařilo se jí.
1|Gerundium a infinitiv|I'm tired of ___ the same story again and again.|hearing|to hear|hear|having hear|Po předložce „of“ následuje gerundium.
1|Gerundium a infinitiv|My parents didn't let me ___ out late.|stay|to stay|staying|stayed|„Let somebody do“ + infinitiv bez „to“.
1|Gerundium a infinitiv|We were not allowed ___ in the corridor.|to run|run|running|for running|„Be allowed“ + infinitiv s „to“.
2|Gerundium a infinitiv|Fancy ___ for a walk?|going|to go|go|to going|„(Do you) fancy“ + gerundium = máš chuť.
1|Gerundium a infinitiv|Don't forget ___ the lights when you leave.|to turn off|turning off|turn off|having turned off|„Forget to do“ = zapomenout něco udělat.
2|Gerundium a infinitiv|I'll never get used to ___ alone.|living|live|be lived|lived|„Get used to“ + gerundium = zvyknout si na.
2|Gerundium a infinitiv|Imagine ___ on a desert island!|living|to live|live|to living|„Imagine“ + gerundium.
2|Gerundium a infinitiv|He was the first man ___ on the Moon.|to walk|walk|who walk|to walking|Po „the first / the last / the only“ se používá infinitiv s „to“.
3|Gerundium a infinitiv|I saw him ___ the road and disappear into the park.|cross|to cross|crossed|to crossing|„See somebody do“ = vidět celý děj. Infinitiv je bez „to“, stejně jako „disappear“.
3|Gerundium a infinitiv|She was seen ___ the building at midnight.|to enter|enter|entered|to entering|V trpném rodě má „see“ infinitiv s „to“: was seen to enter.
2|Gerundium a infinitiv|It's not worth ___ about.|arguing|to argue|argue|to arguing|„Be worth“ + gerundium.
2|Gerundium a infinitiv|Please go on ___. Don't let me interrupt you.|reading|read|to reading|with read|„Go on doing“ = pokračovat v tomtéž.
3|Gerundium a infinitiv|After finishing medical school, she went on ___ a famous surgeon.|to become|becoming|become|to becoming|„Go on to do“ = poté přejít k něčemu dalšímu.
2|Gerundium a infinitiv|I meant ___ you, but I forgot.|to call|calling|call|to calling|„Mean to do“ = mít v úmyslu. „Mean doing“ = znamenat, obnášet.
3|Gerundium a infinitiv|Taking this job would mean ___ to Scotland.|moving|to move|move|to moving|„Mean doing“ = znamenat, obnášet.
2|Gerundium a infinitiv|He is too young ___ a car.|to drive|driving|that he drives|drive|„Too + přídavné jméno + to“ = příliš … na to, aby.
2|Gerundium a infinitiv|Would you like me ___ you a hand?|to give|give|giving|that I give|„Would like somebody to do something“.
2|Gerundium a infinitiv|I'd like you ___ to me carefully.|to listen|listen|listening|that you listen|„Would like somebody to do“. Vazba s „that“ je čechismus.
2|Gerundium a infinitiv|He expected his son ___ a doctor.|to become|become|becoming|that he becomes|„Expect somebody to do something“.
3|Gerundium a infinitiv|There's no ___ what he'll do next.|knowing|to know|know|known|Ustálená vazba „there's no knowing“ = kdo ví, nedá se vědět.
2|Gerundium a infinitiv|She burst out ___ when she saw his hat.|laughing|to laugh|laugh|laughed|„Burst out laughing“, ale „burst into laughter“.
3|Gerundium a infinitiv|He is likely ___ late because of the snow.|to be|being|be|that he is|„Be likely“ + infinitiv s „to“ = pravděpodobně bude.
2|Časy|I ___ my keys. Can you help me look for them?|have lost|had lost|was losing|lose|Minulý děj s následkem v přítomnosti: předpřítomný čas.
1|Časy|When did you last ___ him?|see|saw|seen|have seen|Po „did“ následuje základní tvar slovesa.
2|Časy|I ___ this book for three weeks and I still haven't finished it.|have been reading|am reading|read|had been reading|Děj, který začal v minulosti a trvá dosud: předpřítomný čas průběhový.
2|Časy|While I ___ dinner, the lights went out.|was cooking|have cooked|am cooking|had cooked|Probíhající děj přerušený jiným: minulý čas průběhový.
2|Časy|We ___ each other since we were at school.|have known|know|are knowing|knew|„Since“ + stav trvající dosud: předpřítomný čas. „Know“ nemá průběhový tvar.
2|Časy|Shakespeare ___ more than thirty plays.|wrote|has written|has been writing|was writing|Ukončené období (autor už nežije): minulý čas prostý.
2|Časy|The plane ___ at 7.15 tomorrow morning, according to the timetable.|leaves|has left|leave|is left|Jízdní řády: přítomný čas prostý i pro budoucnost.
1|Časy|Look at those black clouds! It ___.|is going to rain|rains|will have rained|has rained|Předpověď podle toho, co vidíme: be going to.
3|Časy|By the end of the year she ___ her third novel.|will have finished|had finished|has finished|finishes|„By the end of…“ v budoucnosti: předbudoucí čas.
2|Časy|It's the best film I ___.|have ever seen|ever saw it|had ever seen|ever see|Po třetím stupni v přítomnosti: předpřítomný čas s „ever“.
2|Časy|I ___ to bed when I heard a strange noise.|was just going|have just gone|just go|am just going|Děj právě probíhal, když ho něco přerušilo: minulý průběhový.
2|Časy|He told me that he ___ to Japan twice before.|had been|has been|is|was being|Po minulém „told“ se předpřítomný čas mění na předminulý.
2|Časy|This time tomorrow we ___ on the beach.|will be lying|will have lied|lie|are lain|„This time tomorrow“: budoucí čas průběhový. Pozor na pravopis: lie – lying.
2|Časy|I'm sorry I'm late. ___ long?|Have you been waiting|Are you waiting|Do you wait|Did you waited|Děj trvající až do této chvíle: předpřítomný čas průběhový.
2|Časy|It ___ ages since I last played chess.|is|has|had|does|„It is (it's been) ages since…“ = už je to věky, co…
1|Časy|Wait here until I ___ back.|come|will come|would come|am coming|V časových větách po „until“ se nepoužívá „will“.
2|Časy|She ___ just left when you called.|had|has|was|did|Děj předcházel jinému minulému ději: had just left.
2|Časy|I ___ think that spiders were insects. Now I know better.|used to|was used to|use to|would to|„Used to“ + infinitiv = dříve jsem (něco dělal).
1|Časy|What ___ at nine o'clock last night?|were you doing|have you done|did you done|had you doing|Děj probíhající v určitou chvíli: minulý čas průběhový.
1|Časy|The Romans ___ this road almost two thousand years ago.|built|have built|had build|were build|„Ago“ se pojí s minulým časem prostým.
2|Modální slovesa|That ___ be Tom. He's in Australia!|can't|mustn't|needn't|shouldn't to|Jistota, že něco není pravda: can't be. „Mustn't“ znamená zákaz.
2|Modální slovesa|He's not answering. He ___ be asleep already.|might|can|ought|dare|„Might“ = možná. „Can“ se pro konkrétní domněnku v kladné větě nepoužívá.
2|Modální slovesa|You ___ to have seen her face!|ought|should|must|could|„Ought“ je jediné z nich, které se pojí s „to“.
1|Modální slovesa|She ___ play the violin when she was only four.|could|can|is able to|may|Obecná schopnost v minulosti: could.
2|Modální slovesa|Passengers ___ to fasten their seat belts now.|have|must|should|can|„Have to“ + infinitiv. „Must“ a „should“ jsou bez „to“.
1|Modální slovesa|I ___ get up early tomorrow. It's Sunday!|don't have to|mustn't|haven't to|must not to|„Don't have to“ = nemusím. „Mustn't“ = nesmím.
2|Modální slovesa|You ___ have worried so much. Everything turned out fine.|needn't|mustn't|can't|won't|„Needn't have worried“ = zbytečně ses bál.
2|Modální slovesa|Someone ___ have left the gate open, because the dog has escaped.|must|can|should|has|Logický závěr o minulosti: must have + příčestí.
2|Modální slovesa|If you'd asked me, I ___ have lent you the money.|would|will|must|need|Třetí kondicionál: would have + příčestí.
1|Modální slovesa|You ___ better hurry, or you'll miss the bus.|had|would|should|have|„Had better“ (you'd better) = udělal bys lépe, kdybys.
3|Modální slovesa|How ___ you speak to me like that!|dare|must|need|ought|„How dare you!“ = jak se opovažuješ!
2|Modální slovesa|There ___ to be a mistake in the bill. I only had a coffee.|has|must|should|can|„There has to be“ = určitě tam je. Ostatní modální slovesa jsou bez „to“.
3|Modální slovesa|We might as well ___ home. The shop is closed.|go|to go|going|gone|„Might as well“ + infinitiv bez „to“.
2|Modální slovesa|He ___ have been very tired, because he fell asleep at the table.|must|can|ought|should to|Závěr o minulosti: must have been.
1|Trpný rod|The letter ___ yesterday.|was sent|has been sent|is sent|was send|„Yesterday“ vyžaduje minulý čas prostý, zde v trpném rodě: was sent.
1|Trpný rod|English ___ all over the world.|is spoken|is speaking|speaks|is spoke|Trpný rod: is + příčestí minulé (speak – spoke – spoken).
2|Trpný rod|The thieves ___ yet.|haven't been caught|haven't caught|aren't catching|weren't been caught|„Yet“ + předpřítomný čas v trpném rodě.
3|Trpný rod|I don't like ___ what to do.|being told|telling|to be telling|been told|Gerundium v trpném rodě: being told = když mi někdo říká.
2|Trpný rod|When I got there, the room ___.|was being cleaned|was cleaning|has been cleaned|is being cleaned|Minulý průběhový čas v trpném rodě: was being + příčestí.
2|Trpný rod|She ___ a gold watch when she retired.|was given|was gave|was giving|is gave|Trpný rod slovesa se dvěma předměty: she was given a watch.
2|Trpný rod|It ___ that the castle is haunted.|is said|says|is saying|has said|„It is said that“ = říká se, že.
2|Trpný rod|The roof has ___ repaired twice this year.|been|being|be|was|Předpřítomný čas trpný: has been + příčestí.
2|Trpný rod|We are going to ___ next spring.|have the house painted|have painted the house us|let the house painting|get the house paint|„Have something done“ = nechat si něco udělat.
2|Trpný rod|Nobody likes to be ___ at.|laughed|laughing|laugh|laughter|Trpný rod slovesa s předložkou: to be laughed at.
3|Trpný rod|He is supposed ___ here by now.|to be|being|be|that he is|„Be supposed to“ = měl by.
1|Trpný rod|My grandfather ___ in 1946.|was born|is born|has been born|born|„I was born“ = narodil jsem se, vždy v minulém čase.
1|Trpný rod|The house ___ to an old general.|belongs|is belonged|is belonging|has been belonged|„Belong“ nemá trpný rod ani běžně průběhový tvar.
2|Nepřímá řeč|She said she ___ the following day.|would come|will come|comes|has come|Po „said“ se „will“ mění na „would“.
1|Nepřímá řeč|He asked me ___ I liked jazz.|if|that|what|did|Zjišťovací otázka v nepřímé řeči: if / whether.
2|Nepřímá řeč|"Don't be late!" she said. She told me ___ late.|not to be|to not being|don't be|that not be|Nepřímý rozkaz v záporu: told me not to be.
2|Nepřímá řeč|I wonder ___.|what this word means|what does this word mean|what means this word|this word what means|Po „I wonder“ je normální slovosled: podmět + sloveso.
1|Nepřímá řeč|He ___ me that he was ill.|told|said|spoke|explained|„Tell somebody something“, ale „say something (to somebody)“.
2|Nepřímá řeč|Could you explain ___?|this rule to me|me this rule|to me this rule me|me about rule|„Explain something to somebody“. „Explain me“ je častá chyba.
2|Nepřímá řeč|She suggested that we ___ earlier.|leave|to leave|leaving|will leave|„Suggest that“ + podmět + základní tvar (nebo should leave).
2|Nepřímá řeč|He blamed me ___ the accident.|for|of|from|on|„Blame somebody for something“.
2|Nepřímá řeč|They thanked us ___ to the party.|for coming|that we came|to come|of coming|„Thank somebody for“ + gerundium.
2|Nepřímá řeč|The doctor advised me ___ less salt.|to eat|eat|that I eating|to eating|„Advise somebody to do something“.
2|Nepřímá řeč|Do you know who ___?|that man is|is that man|be that man|that man be|V nepřímé otázce stojí podmět před slovesem.
2|Nepřímá řeč|He promised ___ it again.|not to do|to not doing|don't do|not doing|„Promise“ + (not) to + infinitiv.
1|Vztažné věty|My brother, ___ lives in Leeds, is a teacher.|who|that|which|whose|Ve vložené větě oddělené čárkami se nepoužívá „that“.
2|Vztažné věty|The house ___ I was born no longer exists.|where|which|that|what|„Where“ = in which. Se samotným „which“ by musela být předložka „in“.
1|Vztažné věty|I'll never forget the day ___ we met.|when|which|what|whom|U časových údajů: the day when.
2|Vztažné věty|Everything ___ he says is true.|that|what|which it|who|Po „everything, all, nothing“ se používá „that“, nikdy „what“.
2|Vztažné věty|There were fifty guests, most of ___ I had never met.|whom|them|who|which|Po předložce „of“ o lidech: whom.
1|Vztažné věty|He is the only person ___ can help us.|who|whom|which|whose|„Who“ je podmětem vztažné věty.
2|Vztažné věty|The tree ___ leaves are falling is an oak.|whose|which|who's|that|„Whose“ se používá i o věcech.
3|Vztažné věty|This is the hotel ___ we stayed last summer.|at which|which|at that|what|Formálně „at which“ = where. Po předložce nemůže stát „that“.
3|Vztažné věty|All ___ glitters is not gold.|that|what|which it|who|Přísloví: All that glitters is not gold. Po „all“ stojí „that“.
2|Vztažné věty|She married a man ___ she had met on holiday.|whom|which|whose|what|„Whom“ je předmět: kterého potkala.
2|Vztažné věty|The first thing ___ I did was to open the window.|that|what|who|where|„The first thing that…“, nikdy ne „what“.
2|Vztažné věty|People ___ in glass houses should not throw stones.|living|lives|are living|lived they|Zkrácená vztažná věta: people living = people who live.
3|Vztažné věty|The goods ___ last week have not arrived.|ordered|ordering|were ordered|which ordered|Zkrácená vztažná věta v trpném rodě: ordered = which were ordered.
3|Příčestí|___ the letter, she burst into tears.|Having read|Having been read|Being read|To have read|„Having read“ = poté, co ho přečetla.
2|Příčestí|The film was so ___ that we were on the edge of our seats.|exciting|excited|excite|excitement|„Exciting“ = napínavý. „Excited“ = vzrušený, nadšený.
1|Příčestí|I was ___ to hear the news.|shocked|shocking|shock|shockingly|„Shocked“ popisuje pocit člověka, „shocking“ to, co ho vyvolává.
2|Příčestí|Generally ___, the English like tea.|speaking|spoken|speak|to speaking|Ustálené spojení „generally speaking“ = obecně řečeno.
2|Příčestí|She sat on the bench ___ to the birds.|listening|listened|listen|to listening|Přítomné příčestí vyjadřuje současný děj: seděla a poslouchala.
3|Příčestí|___ in 1890, the bridge is still used today.|Built|Building|Having built|To build|Most byl postaven: příčestí s trpným významem.
2|Příčestí|He is a well-___ scientist.|known|knowing|knew|knows|„Well-known“ = dobře známý.
3|Příčestí|Judging ___ his accent, he must be Scottish.|by|with|for|at|„Judging by“ (nebo from) = soudě podle.
2|Příčestí|There were ten people in the room, ___ the children.|including|included|include|to include|„Including“ = včetně.
3|Příčestí|Weather ___, the match will start at three.|permitting|permitted|permits|to permit|Ustálené spojení „weather permitting“ = dovolí-li počasí.
1|Předložky|I'm afraid ___ spiders.|of|from|before|with|„Be afraid of“ = bát se něčeho.
1|Předložky|She is responsible ___ the whole department.|for|of|about|to have|„Responsible for“ = odpovědný za.
2|Předložky|He died ___ a heart attack.|of|on|with|by|„Die of“ (nebo from) = zemřít na. Pozor na české „na“.
1|Předložky|We arrived ___ London late at night.|in|to|at the|into the|„Arrive in“ + město nebo země, „arrive at“ + budova. Nikdy „arrive to“.
1|Předložky|I agree ___ you completely.|with|to|on|by|„Agree with somebody“ = souhlasit s někým.
1|Předložky|Congratulations ___ your anniversary!|on|to|by|with|„Congratulations on“ = blahopřání k.
2|Předložky|The exhibition consists ___ sixty paintings.|of|from|in|by|„Consist of“ = skládat se z.
1|Předložky|I'm looking ___ my glasses. Have you seen them?|for|after|at|to|„Look for“ = hledat, „look after“ = pečovat o.
1|Předložky|He is allergic ___ cats.|to|on|for|against|„Allergic to“ = alergický na.
1|Předložky|What's the difference ___ a crow and a raven?|between|among|from|in|„The difference between A and B“.
3|Předložky|She takes pride ___ her garden.|in|on|of|for|„Take pride in“, ale „be proud of“.
1|Předložky|He's proud ___ his grandchildren.|of|on|in|for|„Proud of“ = hrdý na.
1|Předložky|I'm not interested ___ politics.|in|about|on|for|„Interested in“ = zajímat se o.
3|Předložky|There's no cure ___ the common cold.|for|against|of|to|„A cure for“ = lék na.
1|Předložky|He is famous ___ his paintings of horses.|for|of|with|by|„Famous for“ = proslulý čím.
2|Předložky|She translated the poem ___ Czech.|into|in|to the|on|„Translate from … into …“.
1|Předložky|We've lived here ___ over twenty years.|for|since|during|from|„For“ + délka trvání, „since“ + začátek.
1|Předložky|I fell asleep ___ the film.|during|while|for|since|„During“ + podstatné jméno, „while“ + věta.
2|Předložky|The train was late, but we got there ___ time to see the start.|in|on|at|by|„In time“ = včas, s rezervou. „On time“ = přesně podle plánu.
1|Předložky|He did it ___ purpose.|on|by|with|for|„On purpose“ = schválně. „By accident“ = náhodou.
1|Předložky|I met her ___ chance.|by|on|with|at|„By chance“ = náhodou.
1|Předložky|The shop is closed ___ the moment.|at|in|on|for the|„At the moment“ = právě teď.
1|Předložky|She's been ___ holiday since Monday.|on|at|in|for|„On holiday“ = na dovolené.
1|Předložky|I paid ___ credit card.|by|in|at|on|„Pay by card“, ale „pay in cash“.
2|Předložky|The two brothers have nothing ___ common.|in|at|of|by|„Have something in common“ = mít něco společného.
2|Předložky|He was accused ___ stealing a bicycle.|of|for|from|with|„Accuse of“, ale „charge with“.
3|Předložky|My opinion differs ___ yours.|from|than|to|of|„Differ from“ = lišit se od.
3|Předložky|We should take advantage ___ the fine weather.|of|from|with|on|„Take advantage of“ = využít něčeho.
2|Předložky|She reminds me ___ my sister.|of|on|about|to|„Remind somebody of“ = připomínat někomu někoho.
1|Předložky|He spends a lot of money ___ books.|on|for|in|at|„Spend money on“ = utrácet za.
1|Členy|My uncle is ___ engineer.|an|a|(no article)|the one|U povolání se používá neurčitý člen. „Engineer“ začíná samohláskou.
1|Členy|We usually have ___ lunch at noon.|(no article)|a|the one|an|Názvy jídel jsou obvykle bez členu: have lunch.
1|Členy|She went to ___ bed early.|(no article)|the|a|her a|„Go to bed“ = jít spát, bez členu.
1|Členy|___ Thames flows through London.|The|A|(no article)|An|Názvy řek mají určitý člen.
2|Členy|They climbed ___ Mount Everest.|(no article)|the|a|an|Názvy jednotlivých hor jsou bez členu, pohoří mají „the“ (the Alps).
2|Členy|He was in ___ hospital for a week after his operation.|(no article)|a one|an|some of|Britsky „be in hospital“ = být pacientem v nemocnici, bez členu.
1|Členy|It took us half ___ hour.|an|a|(no article)|one|„Hour“ začíná ve výslovnosti samohláskou: half an hour.
2|Členy|___ life is full of surprises.|(no article)|The|A|An|Obecné abstraktní pojmy jsou bez členu.
2|Členy|She is ___ most intelligent person I know.|the|a|(no article)|an|Třetí stupeň přídavného jména má určitý člen.
1|Členy|We go there twice ___ year.|a|the|in|per the|„Twice a year“ = dvakrát za rok.
3|Členy|He gave me ___ good piece of advice.|a|(no article)|an|some of|„Advice“ je nepočitatelné, ale „a piece of advice“ se počítá.
3|Členy|___ Netherlands is famous for its tulips.|The|(no article)|A|An|Názvy zemí v množném čísle mají „the“: the Netherlands, the USA.
1|Členy|What ___ lovely day!|a|(no article)|the|an|Zvolání s počitatelným podstatným jménem: What a lovely day!
1|Množství a shoda|How ___ luggage have you got?|much|many|few|a lot|„Luggage“ je nepočitatelné: how much.
2|Množství a shoda|The news ___ good today.|is|are|were|have been|„News“ je v angličtině jednotné číslo.
1|Množství a shoda|My trousers ___ too long.|are|is|was|has been|„Trousers“ je vždy množné číslo.
1|Množství a shoda|Everybody ___ to be happy.|wants|want|are wanting|have wanted|„Everybody“ se pojí s jednotným číslem.
2|Množství a shoda|I bought two ___ of bread.|loaves|loafs|breads|loaf|Loaf – loaves. „Bread“ je nepočitatelné.
1|Množství a shoda|There ___ too many mistakes in this text.|are|is|has been|was|Množné číslo „mistakes“ vyžaduje „there are“.
2|Množství a shoda|Very ___ people know this secret, perhaps only two or three.|few|little|a few|less|„Few“ = málo, skoro nikdo (počitatelné). „Little“ patří k nepočitatelným.
3|Množství a shoda|A number of students ___ absent today.|are|is|was|has been|„A number of“ (několik) + množné číslo.
2|Množství a shoda|He has ___ friends, so he is rarely lonely.|a lot of|much|a little|a great deal of|„Friends“ je počitatelné. „Much“ a „a great deal of“ patří k nepočitatelným.
3|Množství a shoda|Two thirds of the cake ___ gone.|is|are|were|have|U zlomků rozhoduje podstatné jméno: „cake“ je jednotné číslo.
2|Množství a shoda|The furniture in this room ___ very old.|is|are|were|have been|„Furniture“ je nepočitatelné, vždy jednotné číslo.
1|Množství a shoda|I've lost two ___ this year.|teeth|tooths|teeths|tooth|Nepravidelné množné číslo: tooth – teeth.
2|Množství a shoda|Every one of the windows ___ broken.|was|were|are|have been|„Every one of“ + jednotné číslo.
1|Množství a shoda|There are three ___ in the field.|sheep|sheeps|sheepes|ship|„Sheep“ má stejný tvar v jednotném i množném čísle.
1|Množství a shoda|I'd like ___ water, please.|some|any|a few|many|V kladné prosbě „some“. „Water“ je nepočitatelné.
1|Srovnávání|She is ___ than her sister.|much taller|more taller|very taller|the tallest|Druhý stupeň zesiluje „much“. „More taller“ je zdvojené stupňování.
2|Srovnávání|It's getting ___.|colder and colder|more and more cold|colder and more|the colder|„Čím dál chladněji“ = druhý stupeň zopakovaný dvakrát.
2|Srovnávání|He is not ___ clever as he thinks.|so|such|more|too|V záporu „not so/as … as“.
1|Srovnávání|This road is ___ than that one.|worse|badder|more bad|worst|Nepravidelné stupňování: bad – worse – the worst.
1|Srovnávání|My suitcase is twice ___ yours.|as heavy as|heavier as|so heavy than|more heavy|Násobky: twice as + přídavné jméno + as.
3|Srovnávání|Which of the two roads is ___?|the shorter|shorter than|the most short|more shorter|Při srovnání dvou věcí se pečlivě používá druhý stupeň s „the“.
2|Srovnávání|I have ___ money than you.|less|fewer|little|lesser of|„Money“ je nepočitatelné: less.
2|Srovnávání|She sings ___ than anyone I know.|more beautifully|more beautiful|beautifuller|most beautifully|Příslovce na -ly se stupňují pomocí „more“.
2|Srovnávání|He works harder than ___ else in the office.|anyone|someone|no one|everyone's|Ve srovnání po „than“ se používá „anyone“.
2|Srovnávání|The sooner we start, ___.|the sooner we'll finish|we'll finish sooner|the soonest we'll finish|sooner we finish|„The“ + druhý stupeň, „the“ + druhý stupeň = čím dříve, tím dříve.
1|Srovnávání|It's one of ___ cities in Europe.|the oldest|the older|oldest|most old|„One of the“ + třetí stupeň + množné číslo.
2|Srovnávání|I'm not ___ interested in football as you are.|as|more|than|such|„Not as … as“ = ne tak … jako.
2|Spojky|___ the fact that he was ill, he went to work.|Despite|Although|However|Even though|Před „the fact that“ stojí „despite“ nebo „in spite of“.
2|Spojky|She speaks French, ___ her husband doesn't.|whereas|despite|during|unless|„Whereas“ = kdežto, zatímco (protiklad).
2|Spojky|It was raining; ___, we went for a walk.|nevertheless|although|despite|whereas|„Nevertheless“ = přesto. Spojuje samostatné věty.
1|Spojky|The match was cancelled ___ the heavy snow.|because of|because|due|since|„Because of“ + podstatné jméno, „because“ + věta.
2|Spojky|He is ___ rich nor famous.|neither|either|not|both|„Neither … nor“ = ani … ani.
2|Spojky|You can have ___ tea or coffee.|either|neither|both|whether|„Either … or“ = buď … nebo.
2|Spojky|___ my wife and I enjoy opera.|Both|Either|Neither|As|„Both … and“ = jak … tak.
2|Spojky|I'll go ___ you like it or not.|whether|if|either|unless|„Whether … or not“ = ať už … nebo ne.
2|Spojky|Now ___ you mention it, I do remember him.|that|when that|than|what|„Now that“ = teď, když.
2|Spojky|He ran as fast as he could ___ he should miss the train.|lest|unless|that not|so not|„Lest“ (formální) = aby ne. Pojí se s „should“ nebo konjunktivem.
2|Spojky|___ I admire his courage, I think he is foolish.|Much as|As much|So much|However much that|„Much as“ = ačkoli velmi.
3|Spojky|As far as I'm ___, you can keep it.|concerned|concerning|concern|concerns|„As far as I'm concerned“ = pokud jde o mne.
2|Spojky|He didn't come, ___ did he call.|nor|or|so|and not|„Nor“ + inverze = ani nezavolal.
1|Spojky|She has been here ___ seven o'clock.|since|for|from|by|„Since“ + okamžik začátku.
2|Spojky|He bought a map ___ get lost.|so as not to|to not that|in order not|for don't|Účel v záporu: so as not to + infinitiv.
2|Dovětky a tázací fráze|You haven't met my wife, ___?|have you|haven't you|did you|do you|Záporná věta má kladný dovětek: have you?
2|Dovětky a tázací fráze|Everybody knows that, ___?|don't they|doesn't he|do they|isn't it|Po „everybody“ je v dovětku „they“.
1|Dovětky a tázací fráze|There's a pub nearby, ___?|isn't there|isn't it|is there|hasn't there|Po „there is“ zůstává v dovětku „there“.
2|Dovětky a tázací fráze|Pass me the salt, ___?|will you|do you|don't you|are you|Po rozkazovacím způsobu následuje „will you?“
3|Dovětky a tázací fráze|He'd never been there before, ___?|had he|hadn't he|would he|did he|„He'd been“ = he had been. „Never“ je zápor, proto kladné „had he?“
1|Dovětky a tázací fráze|You will write to us, ___?|won't you|will you not to|don't you|aren't you|„Will“ → „won't you?“
3|Dovětky a tázací fráze|They ought to apologise, ___?|shouldn't they|don't they|mustn't they|aren't they|K „ought to“ se běžně tvoří dovětek „shouldn't“ (formálně oughtn't).
1|Dovětky a tázací fráze|How about ___ a break?|taking|to take|take|to taking|„How about“ + gerundium.
1|Dovětky a tázací fráze|What's the weather ___ in Scotland?|like|as|how|so|„What's the weather like?“ = jaké je počasí?
1|Dovětky a tázací fráze|___ have you been to London?|How many times|How much times|How long times|What times|„Times“ (krát) je počitatelné: how many times.
1|Dovětky a tázací fráze|___ is it from here to the station?|How far|How long way|What far|How much far|Na vzdálenost se ptáme „How far is it?“
1|Dovětky a tázací fráze|Who ___ the telephone?|invented|does invented|did invented|has invent|Je-li „who“ podmětem, tvoří se otázka bez „did“.
1|Frázová slovesa|Please ___ your shoes before you come in.|take off|take up|take over|take after|„Take off“ = sundat, zout.
1|Frázová slovesa|I'm trying to ___ smoking.|give up|give in|give away|give back|„Give up“ + gerundium = přestat s něčím.
1|Frázová slovesa|Could you ___ the radio? I can't hear it.|turn up|turn off|turn down|turn over|„Turn up“ = zesílit, „turn down“ = zeslabit.
2|Frázová slovesa|Her car ___ on the motorway.|broke down|broke in|broke up|broke out|„Break down“ = porouchat se.
2|Frázová slovesa|The war ___ in 1939.|broke out|broke down|broke up|broke off|„Break out“ = vypuknout.
1|Frázová slovesa|Who will ___ the children while you're away?|look after|look for|look into|look up|„Look after“ = postarat se o.
2|Frázová slovesa|If you don't know the word, ___ in the dictionary.|look it up|look up it|look it after|look for up|„Look up“ = vyhledat. Zájmeno stojí mezi slovesem a částicí.
3|Frázová slovesa|The police are ___ the robbery.|looking into|looking after|looking up|looking like|„Look into“ = vyšetřovat, prozkoumat.
2|Frázová slovesa|I ___ an old friend in the supermarket yesterday.|ran into|ran out of|ran up|ran off|„Run into“ = náhodou potkat.
3|Frázová slovesa|We'll have to ___ without sugar.|do|make|get|go for|„Do without“ = obejít se bez.
2|Frázová slovesa|She ___ a brilliant idea.|came up with|came down with|came across to|came up to|„Come up with“ = přijít s nápadem.
2|Frázová slovesa|I ___ this photo while I was tidying the attic.|came across|came over|came round|came up|„Come across“ = náhodou najít.
2|Frázová slovesa|The match has been ___ because of the snow.|called off|called on|called up|called for|„Call off“ = zrušit.
3|Frázová slovesa|He ___ his grandfather's farm when he was thirty.|took over|took off|took after|took out|„Take over“ = převzít.
3|Frázová slovesa|I can't ___ what he's writing. It's illegible.|make out|make up|make off|make for|„Make out“ = rozluštit, rozeznat.
2|Frázová slovesa|He ___ the whole story. Not a word was true.|made up|made out of|made for|made off|„Make up“ = vymyslet si.
3|Frázová slovesa|They had an argument, but they soon ___.|made up|made out|made off|made over|„Make up“ = také usmířit se.
2|Frázová slovesa|The firefighters ___ the fire within an hour.|put out|put off|put on|put up|„Put out“ = uhasit.
2|Frázová slovesa|I was ___ by a strict aunt.|brought up|grown up|brought out|raised up from|„Bring up“ = vychovat. „Grow up“ = vyrůst.
1|Frázová slovesa|I grew ___ in a small village.|up|on|out|off|„Grow up“ = vyrůst, dospět.
3|Frázová slovesa|He got ___ with a warning.|away|over|along|up|„Get away with“ = vyváznout s, projít bez trestu.
2|Frázová slovesa|Do you get ___ well with your neighbours?|on|over|up|in|„Get on (well) with“ = vycházet s.
2|Frázová slovesa|I'm really looking ___ to the holidays.|forward|onward|up|on|„Look forward to“ = těšit se na.
1|Frázová slovesa|Hold ___, please. I'll see if she's in.|on|off|up|out|„Hold on“ = počkejte (u telefonu).
3|Frázová slovesa|This milk has ___. It smells terrible.|gone off|gone out|gone up|gone over|„Go off“ = zkazit se.
1|Frázová slovesa|Prices have ___ again.|gone up|gone off|gone on|gone through|„Go up“ = stoupnout.
1|Frázová slovesa|You must ___ this form.|fill in|fill down|fill off|fill over|„Fill in“ = vyplnit.
2|Záludná slova|Could you ___ me your pen for a moment?|lend|borrow|loan from|rent|„Lend“ = půjčit někomu. „Borrow“ = půjčit si.
1|Záludná slova|May I ___ your umbrella?|borrow|lend|borrow me|lend from|„Borrow“ = půjčit si od někoho.
1|Záludná slova|She ___ a mistake.|made|did|had done|created a|„Make a mistake“, ale „do homework“.
1|Záludná slova|I have to ___ the shopping this afternoon.|do|make|go|have|„Do the shopping“ = nakoupit.
2|Záludná slova|Can I ask you to do me a ___?|favour|thanks|pleasure|help|„Do somebody a favour“ = udělat někomu laskavost.
1|Záludná slova|The jacket doesn't ___ me. It's too small.|fit|suit|match|pass|„Fit“ = padnout velikostí. „Suit“ = slušet.
1|Záludná slova|Blue really ___ you. You look lovely.|suits|fits|matches|passes|„Suit“ = slušet. „Fit“ = být správná velikost.
2|Záludná slova|Did you ___ the boy of his homework?|remind|remember|recall|memorise|„Remind“ = připomenout někomu. „Remember“ = pamatovat si.
2|Záludná slova|I couldn't ___ the bus, so I walked.|catch|take off|fetch|reach on|„Catch a bus“ = stihnout autobus.
1|Záludná slova|He is ___ tired to play.|too|to|two|so|„Too … to“ = příliš … na to, aby.
1|Záludná slova|The dog wagged ___ tail.|its|it's|his's|their's|„Its“ = jeho. „It's“ = it is / it has.
1|Záludná slova|___ going to be late if they don't hurry.|They're|Their|There|Theirs|„They're“ = they are. „Their“ = jejich, „there“ = tam.
1|Záludná slova|Don't ___ your temper!|lose|loose|lost|loosen|„Lose“ = ztratit. „Loose“ = volný.
1|Záludná slova|Everyone came to the party ___ Peter, who was ill.|except|accept|expect|besides of|„Except“ = kromě. „Accept“ = přijmout, „expect“ = očekávat.
3|Záludná slova|The ___ of the school gave a speech.|principal|principle|principally|principled|„Principal“ = ředitel. „Principle“ = zásada.
2|Záludná slova|I haven't seen him ___.|lately|late|latest|last|„Lately“ = v poslední době. „Late“ = pozdě.
1|Záludná slova|The film was ___ good. I loved every minute.|really|real|realistic|realise|Přídavné jméno rozvíjí příslovce: really good.
1|Záludná slova|The soup smells ___.|delicious|deliciously|well tasted|goodly|Po slovesech smyslů (smell, taste, look) stojí přídavné jméno.
1|Záludná slova|You look ___. What's the matter?|sad|sadly|sadness|saddening|„Look“ ve smyslu „vypadat“ + přídavné jméno.
1|Záludná slova|Speak ___. The baby is sleeping.|quietly|quiet|quite|quitely|Způsob vyjadřuje příslovce „quietly“. „Quite“ = docela.
1|Záludná slova|He plays chess very ___.|well|good|goodly|nice|Příslovce od „good“ je „well“.
1|Záludná slova|He is a chess player, just ___ his father.|like|as|how|alike|„Like“ + podstatné jméno = jako (podobně).
1|Záludná slova|She works ___ a nurse.|as|like|how|than|„As“ = v roli, v povolání.
2|Záludná slova|I had to wait ___ I was tired.|even though|even|despite|however|„Even though“ = přestože, uvozuje celou větu.
3|Záludná slova|He sat ___ me at dinner, so we could talk easily.|beside|besides|except|aside|„Beside“ = vedle. „Besides“ = kromě toho.
3|Záludná slova|This is a very ___ building. Kings were crowned here.|historic|historical|history|historian|„Historic“ = historicky významný. „Historical“ = týkající se dějin.
3|Záludná slova|Turn off the lights. Let's be ___.|economical|economic|economy|economics|„Economical“ = úsporný. „Economic“ = hospodářský.
2|Falešní přátelé|He's very ___. He always understands other people's feelings.|sensitive|sensible|sensational|sensual|„Sensitive“ = citlivý. „Sensible“ = rozumný.
2|Falešní přátelé|Be ___! You can't go out in the snow without a coat.|sensible|sensitive|sympathetic|actual|„Sensible“ = rozumný, ne „senzibilní“.
2|Falešní přátelé|The ___ president was elected two years ago.|current|actual|eventual|concurrent|„Aktuální, současný“ = current. „Actual“ = skutečný.
2|Falešní přátelé|We waited for two hours and ___ the bus came.|eventually|possibly|exactly|accidental|„Eventually“ = nakonec, ne „eventuálně“.
1|Falešní přátelé|She works in a ___ that makes shoes.|factory|fabric|fabrication|manufacture|„Továrna“ = factory. „Fabric“ = látka.
2|Falešní přátelé|The ___ in this restaurant is excellent. Our compliments to the cook!|chef|chief|boss|leader|„Chef“ = šéfkuchař. „Chief“ = náčelník, vedoucí.
2|Falešní přátelé|What a ___ little dog! He wags his tail at everybody.|nice|sympathetic|sympathy|symphonic|„Sympatický“ = nice, likeable. „Sympathetic“ = soucitný.
2|Falešní přátelé|He went to a ___ school until he was eighteen and then to university.|grammar|gymnasium|gymnastic|gymnast|„Gymnázium“ = britsky grammar school. „Gymnasium“ = tělocvična.
1|Falešní přátelé|We need a new light ___.|bulb|pot|pear|onion|„Žárovka“ = (light) bulb.
1|Falešní přátelé|Can you give me the ___ for this cake?|recipe|receipt|prescription|receiver|„Recipe“ = recept na jídlo. „Receipt“ = účtenka, „prescription“ = recept od lékaře.
2|Falešní přátelé|The doctor wrote me a ___ for antibiotics.|prescription|recipe|receipt|description|„Prescription“ = lékařský předpis.
2|Falešní přátelé|Keep the ___ in case you want to return the shirt.|receipt|recipe|reception|bill of fare|„Receipt“ = účtenka.
2|Falešní přátelé|My grandfather is retired and gets a ___.|pension|penny|pensive|boarding house|„Pension“ = důchod. Penzion = guest house.
3|Falešní přátelé|He's studying to become a ___. He loves atoms.|physicist|physician|physical|psychic|„Physicist“ = fyzik. „Physician“ = lékař.
2|Falešní přátelé|I need to buy some petrol ___ I reach the motorway.|before|until|to|than|„Než“ v časovém smyslu = before. „Than“ patří ke srovnání.
1|Idiomy|It's raining cats and ___.|dogs|mice|frogs|buckets|„It's raining cats and dogs“ = leje jako z konve.
1|Idiomy|The exam was a piece of ___.|cake|bread|pie|sugar|„A piece of cake“ = hračka, snadná věc.
2|Idiomy|Don't count your ___ before they are hatched.|chickens|eggs|ducks|pennies|Neříkej hop, dokud nepřeskočíš.
2|Idiomy|A bird in the ___ is worth two in the bush.|hand|cage|nest|tree|Lepší vrabec v hrsti než holub na střeše.
2|Idiomy|Don't beat about the ___. Tell me the truth.|bush|tree|hedge|house|„Beat about the bush“ = chodit kolem horké kaše.
2|Idiomy|He let the cat out of the ___.|bag|box|house|sack|„Let the cat out of the bag“ = prozradit tajemství.
3|Idiomy|Once in a blue ___, he buys a round of drinks.|moon|sky|sea|month|„Once in a blue moon“ = jednou za uherský rok.
2|Idiomy|I'm feeling a bit under the ___ today.|weather|cloud|rain|table|„Under the weather“ = necítit se dobře.
3|Idiomy|Every cloud has a silver ___.|lining|line|border|shadow|Všechno zlé je k něčemu dobré.
2|Idiomy|Actions speak louder than ___.|words|voices|speeches|promises|Činy mluví hlasitěji než slova.
1|Idiomy|The early bird catches the ___.|worm|fish|fly|crumb|Ranní ptáče dál doskáče.
2|Idiomy|You can't judge a ___ by its cover.|book|man|gift|letter|Nesuď knihu podle obalu.
3|Idiomy|Too many cooks spoil the ___.|broth|cake|meat|kitchen|Mnoho kuchařů zkazí polévku. „Broth“ = vývar.
2|Idiomy|You can't teach an old ___ new tricks.|dog|horse|cat|fox|Starého psa novým kouskům nenaučíš.
1|Idiomy|When in Rome, do as the ___ do.|Romans|Italians|locals|others|Kdo chce s vlky býti, musí s nimi výti.
3|Idiomy|He was born with a silver ___ in his mouth.|spoon|coin|fork|ring|Narodit se do bohaté rodiny.
2|Idiomy|Speak of the ___! We were just talking about you.|devil|wolf|angel|king|My o vlku a vlk za dveřmi. Anglicky „speak of the devil“.
2|Idiomy|She has a sweet ___. She can't resist chocolate.|tooth|tongue|mouth|teeth|„Have a sweet tooth“ = být na sladké.
2|Idiomy|Keep an ___ on my bag, will you?|eye|ear|arm|elbow|„Keep an eye on“ = dohlédnout na.
1|Idiomy|Football is not my cup of ___.|tea|coffee|milk|cocoa|„Not my cup of tea“ = není to nic pro mě.
1|Idiomy|Better late than ___.|never|ever|later|nothing|Lépe pozdě než nikdy.
2|Idiomy|Where there's a will, there's a ___.|way|road|path|hope|Kde je vůle, tam je cesta. V angličtině „a way“.
2|Idiomy|You've hit the ___ on the head.|nail|hammer|point|ball|Uhodil jsi hřebíček na hlavičku.
2|Idiomy|All's well that ___ well.|ends|goes|starts|finishes|Konec dobrý, všechno dobré.
2|Idiomy|He killed two birds with one ___.|stone|shot|arrow|blow|Zabít dvě mouchy jednou ranou. Anglicky dva ptáky jedním kamenem.
2|Která věta je správně|Vyberte správnou větu.|I have lived here for ten years.|I live here since ten years.|I am living here since ten years.|I have lived here since ten years.|Délka trvání do současnosti: předpřítomný čas + „for“.
2|Která věta je správně|Vyberte správnou větu.|She doesn't like it either.|She doesn't like it too.|She doesn't like it neither.|She doesn't likes it either.|V záporné větě „také“ = either.
1|Která věta je správně|Vyberte správnou větu.|He speaks English very well.|He speaks very well English.|He speaks very good English language.|He very well speaks English.|Předmět stojí hned za slovesem, příslovce až za ním.
2|Která věta je správně|Vyberte správnou větu.|I look forward to seeing you.|I look forward to see you.|I look forward seeing you.|I am look forward to seeing you.|„To“ je zde předložka, proto gerundium: to seeing.
2|Která věta je správně|Vyberte správnou větu.|Neither of them knows the answer.|Neither of them doesn't know the answer.|Neither of they knows the answer.|Neither them knows the answer.|„Neither“ už je zápor, druhý zápor do věty nepatří.
1|Která věta je správně|Vyberte správnou větu.|I have never been to Ireland.|I haven't never been to Ireland.|I have never been in the Ireland.|I never have been to the Ireland.|V angličtině jen jeden zápor. Navštívit místo = have been to. „Ireland“ je bez členu.
1|Která věta je správně|Vyberte správnou větu.|People are strange.|People is strange.|Peoples is strange.|The people is strange.|„People“ (lidé) je množné číslo.
2|Která věta je správně|Vyberte správnou větu.|She asked me where I was from.|She asked me where was I from.|She asked me where from I was.|She asked to me where I was from.|Nepřímá otázka má normální slovosled. „Ask“ je bez „to“.
1|Která věta je správně|Vyberte správnou větu.|He always comes home late.|He comes always home late.|Always he comes home late.|He comes home late always at.|Příslovce četnosti stojí před významovým slovesem.
2|Která věta je správně|Vyberte správnou větu.|It depends on the weather.|It depends of the weather.|It is depending from the weather.|It depends the weather.|„Depend on“ = záviset na.
2|Která věta je správně|Vyberte správnou větu.|Let me know when you arrive.|Let me know when will you arrive.|Let me to know when you arrive.|Let me knowing when you arrive.|„Let“ + infinitiv bez „to“. Po časovém „when“ přítomný čas.
1|Která věta je správně|Vyberte správnou větu.|I'd like to go home.|I'd like go home.|I'd like to go to home.|I'd like going to home.|„Would like to“ + infinitiv. „Go home“ je bez předložky.
1|Která věta je správně|Vyberte správnou větu.|How do you say this in English?|How you say this in English?|How do you say this on English?|How say you this in English?|V otázce je pomocné sloveso „do“. „In English“ = anglicky.
1|Která věta je správně|Vyberte správnou větu.|He made me laugh.|He made me to laugh.|He made me laughing.|He did me laugh.|„Make somebody do“ + infinitiv bez „to“.
2|Která věta je správně|Vyberte správnou větu.|There is nothing to worry about.|There isn't nothing to worry about.|There is nothing to worry.|It is nothing about to worry.|Jen jeden zápor a předložka „about“ na konci zůstává.
2|Která věta je správně|Vyberte správnou větu.|I'm looking for my glasses.|I'm looking my glasses for.|I'm looking to my glasses.|I'm searching after my glasses.|„Look for“ = hledat.
1|Která věta je správně|Vyberte správnou větu.|My hair is wet.|My hairs are wet.|My hair are wet.|Mine hair is wet.|„Hair“ (vlasy) je v angličtině jednotné číslo.
2|Která věta je správně|Vyberte správnou větu.|He is an old friend of mine.|He is an old friend of me.|He is an old friend of my.|He is a my old friend.|„A friend of mine“ = můj přítel (jeden z mých přátel).
2|Která věta je správně|Vyberte správnou větu.|Two years is a long time.|Two years are a long times.|Two year is a long time.|Two years is long time.|Časový úsek jako celek má sloveso v jednotném čísle.
2|Která věta je správně|Vyberte správnou větu.|I have been waiting for you for an hour.|I am waiting for you since an hour.|I am waiting on you an hour already long.|I wait for you for an hour.|Děj trvající dosud: předpřítomný čas průběhový + „for“.
2|Přací věty|I wish I ___ (speak) Spanish. I'd love to talk to them.|=spoke/could speak|Přání o přítomnosti: wish + minulý čas.
1|Podmínkové věty|If it ___ (rain) tomorrow, we will stay at home.|=rains|První kondicionál: po „if“ přítomný čas prostý.
2|Podmínkové věty|Had I known, I would have ___ (come) sooner.|=come|Would have + příčestí minulé: come – came – come.
1|Časy|She has just ___ (break) her glasses.|=broken|Předpřítomný čas: has + příčestí minulé (break – broke – broken).
1|Časy|I'll tell him when he ___ (get) here.|=gets|Po časovém „when“ se nepoužívá „will“, ale přítomný čas.
2|Časy|We had never ___ (fly) before that trip.|=flown|Předminulý čas: had + příčestí (fly – flew – flown).
2|Gerundium a infinitiv|It's no good ___ (complain) about it.|=complaining|„It's no good“ + gerundium = nemá cenu.
2|Gerundium a infinitiv|He is thinking of ___ (sell) his house.|=selling|Po předložce „of“ následuje gerundium.
2|Gerundium a infinitiv|I'm fed up with ___ (wait) for him.|=waiting|Po předložce „with“ následuje gerundium.
2|Gerundium a infinitiv|Do you feel like ___ (go) out tonight?|=going|„Feel like“ + gerundium = mít chuť.
2|Gerundium a infinitiv|She left without ___ (tell) anyone.|=telling|Po předložce „without“ následuje gerundium.
1|Nepravidelná slovesa|He ___ (catch) a big fish last Sunday.|=caught|Catch, caught, caught = chytit.
2|Nepravidelná slovesa|I have never ___ (ride) a camel.|=ridden|Ride, rode, ridden = jet na (zvířeti, kole).
2|Nepravidelná slovesa|The dog ___ (bite) the postman yesterday.|=bit|Bite, bit, bitten = kousnout.
1|Nepravidelná slovesa|She ___ (teach) me everything I know.|=taught/has taught|Teach, taught, taught = učit.
2|Nepravidelná slovesa|The bell has already ___ (ring).|=rung|Ring, rang, rung = zvonit.
2|Nepravidelná slovesa|He had ___ (steal) the money from his own brother.|=stolen|Steal, stole, stolen = ukrást.
1|Nepravidelná slovesa|The leaves have ___ (fall) from the trees.|=fallen|Fall, fell, fallen = padat.
3|Nepravidelná slovesa|My grandmother ___ (sew) this dress sixty years ago.|=sewed|Sew, sewed, sewn = šít.
1|Nepravidelná slovesa|He ___ (throw) the ball over the fence and ran away.|=threw|Throw, threw, thrown = hodit.
3|Nepravidelná slovesa|I ___ (seek) his advice before I bought the house.|=sought/had sought|Seek, sought, sought = hledat, vyhledat.
3|Nepravidelná slovesa|The river has ___ (overflow) its banks.|=overflowed|Pozor: „overflow“ je pravidelné, overflowed. Netvoří se jako „fly – flown“.
2|Nepravidelná slovesa|The picture was ___ (draw) by a child.|=drawn|Draw, drew, drawn = kreslit.
3|Nepravidelná slovesa|She has ___ (weave) a beautiful carpet.|=woven|Weave, wove, woven = tkát.
2|Tvoření slov|He made a wise ___ (decide).|=decision|Podstatné jméno od „decide“ je „decision“.
2|Tvoření slov|Her sudden ___ (arrive) surprised us all.|=arrival|Podstatné jméno od „arrive“ je „arrival“.
2|Tvoření slov|The ___ (deep) of the lake is unknown.|=depth|Deep – depth, wide – width, long – length.
3|Tvoření slov|He is completely ___ (rely). He never keeps his word.|=unreliable|Rely → reliable (spolehlivý) → unreliable (nespolehlivý).
3|Tvoření slov|I need your ___ (approve) before I sign it.|=approval|Podstatné jméno od „approve“ je „approval“.
3|Tvoření slov|His ___ (poor) did not stop him from being generous.|=poverty|Podstatné jméno od „poor“ je „poverty“.
1|Tvoření slov|They celebrated their ___ (free) with songs.|=freedom|Podstatné jméno od „free“ je „freedom“.
1|Tvoření slov|It is ___ (possible) to be in two places at once.|=impossible|Před „p“ se zápor tvoří předponou „im-“.
2|Tvoření slov|The actor's ___ (perform) was brilliant.|=performance|Podstatné jméno od „perform“ je „performance“.
2|Tvoření slov|She has great ___ (strong) of character.|=strength|Podstatné jméno od „strong“ je „strength“.
2|Tvoření slov|The ___ (high) of the tower is 96 metres.|=height|Podstatné jméno od „high“ je „height“.
3|Tvoření slov|He apologised for his ___ (polite) remark.|=impolite|Rude, nezdvořilý: před „p“ předpona „im-“.
1|Předložky|He is married ___ a dentist. (doplňte předložku)|=to|„Be married to“, i když česky řekneme „s“.
1|Předložky|I'm waiting ___ the bus. (doplňte předložku)|=for|„Wait for“ = čekat na.
1|Předložky|She is listening ___ the radio. (doplňte předložku)|=to|„Listen to“ = poslouchat něco.
2|Předložky|It was very kind ___ you to help. (doplňte předložku)|=of|„It is kind of you“ = je to od vás milé.
2|Předložky|I'm good at maths, but terrible ___ drawing. (doplňte předložku)|=at|„Terrible at“ stejně jako „good at“.
1|Význam slov|Co znamená „umbrella“?|deštník|ubrus|kabát|židle|Take an umbrella, it's raining. = Vezmi si deštník, prší.
1|Význam slov|Co znamená „neighbour“?|soused|strýc|host|nepřítel|Our neighbour has a dog. = Náš soused má psa.
1|Význam slov|Co znamená „kitchen“?|kuchyně|kuře|sklep|ložnice|„Kitchen“ = kuchyně. Kuře je „chicken“.
1|Význam slov|Co znamená „weather“?|počasí|jestli|kůže|závaží|„Weather“ = počasí. „Whether“ (jestli) se vyslovuje stejně.
1|Význam slov|Co znamená „knight“?|jezdec, rytíř|noc|král|nůž|V šachu je „knight“ jezdec. „K“ na začátku se nevyslovuje, zní jako „night“.
1|Význam slov|Co znamená „bishop“?|střelec, biskup|věž|pěšec|obchodník|V šachu je „bishop“ střelec, jinak biskup.
1|Význam slov|Co znamená „pawn“?|pěšec|dáma|tlapa|král|V šachu je „pawn“ pěšec. Tlapa je „paw“.
1|Význam slov|Co znamená „bridge“?|most|břeh|nevěsta|cihla|Tower Bridge je most přes Temži. Nevěsta je „bride“.
1|Význam slov|Co znamená „library“?|knihovna|knihkupectví|svoboda|laboratoř|„Library“ = knihovna. Knihkupectví je „bookshop“.
1|Význam slov|Co znamená „breakfast“?|snídaně|přestávka|večeře|svačina|„Breakfast“ doslova znamená přerušit (break) půst (fast).
1|Význam slov|Co znamená „heavy“?|těžký|nebeský|vysoký|široký|This box is heavy. = Ta krabice je těžká. Nebe je „heaven“.
1|Význam slov|Co znamená „to forget“?|zapomenout|odpustit|dostat|získat|„Forget“ = zapomenout. „Forgive“ = odpustit.
1|Význam slov|Co znamená „mushroom“?|houba|pokoj|myš|mech|We picked mushrooms in the forest. = V lese jsme sbírali houby.
1|Význam slov|Co znamená „spring“ jako roční období?|jaro|léto|podzim|zima|„Spring“ = jaro, ale také pramen nebo pružina.
1|Význam slov|Co znamená „empty“?|prázdný|plný|čistý|levný|The bottle is empty. = Láhev je prázdná.
1|Význam slov|Co znamená „to laugh“?|smát se|plakat|ležet|milovat|He laughed at the joke. = Zasmál se tomu vtipu.
1|Význam slov|Co znamená „grandson“?|vnuk|děda|synovec|zeť|„Grandson“ = vnuk, „granddaughter“ = vnučka.
1|Význam slov|Co znamená „castle“?|hrad|dobytek|kostel|kopec|V šachu „to castle“ znamená udělat rošádu. Dobytek je „cattle“.
1|Význam slov|Co znamená „glasses“?|brýle|boty|trávy|rukavice|Where are my glasses? = Kde mám brýle? Rukavice jsou „gloves“.
1|Význam slov|Co znamená „beard“?|vousy|medvěd|pták|prkno|He has a white beard. = Má bílé vousy. Medvěd je „bear“, pták „bird“.
2|Význam slov|Co znamená „stubborn“?|tvrdohlavý|poddajný|hloupý|statečný|He is as stubborn as a mule. = Je tvrdohlavý jako mezek.
2|Význam slov|Co znamená „to achieve“?|dosáhnout|archivovat|vyhnout se|vzdát se|She achieved her goal. = Dosáhla svého cíle.
2|Význam slov|Co znamená „thorough“?|důkladný|skrz|ačkoli|drsný|„Thorough“ = důkladný. „Through“ = skrz, „though“ = ačkoli, „tough“ = tuhý.
2|Význam slov|Co znamená „to borrow“?|půjčit si|půjčit někomu|pohřbít|vrtat|„Borrow“ = půjčit si. „Lend“ = půjčit někomu. „Bury“ = pohřbít.
2|Význam slov|Co znamená „generous“?|štědrý|obecný|geniální|jemný|It was very generous of you. = To od vás bylo velmi štědré.
2|Význam slov|Co znamená „to postpone“?|odložit|předpovědět|poslat poštou|potrestat|The match was postponed. = Zápas byl odložen.
2|Význam slov|Co znamená „ankle“?|kotník|strýc|loket|kotva|I twisted my ankle. = Vyvrtl jsem si kotník. Kotva je „anchor“.
2|Význam slov|Co znamená „purpose“?|účel|návrh|peněženka|purpur|„Purpose“ = účel, záměr. Návrh je „proposal“.
2|Význam slov|Co znamená „to whisper“?|šeptat|pískat|šlehat|přát si|She whispered in his ear. = Šeptala mu do ucha. Pískat je „whistle“.
2|Význam slov|Co znamená „ancient“?|starověký|úzkostný|vzdálený|předek|Ancient Greece = starověké Řecko. Předek je „ancestor“.
2|Význam slov|Co znamená „to deserve“?|zasloužit si|sloužit|opustit|popsat|You deserve a rest. = Zasloužíte si odpočinek.
2|Význam slov|Co znamená „rook“?|věž (v šachu)|střelec (v šachu)|kuchař|zatáčka|V šachu je „rook“ věž. Mimo šachy je to havran polní.
2|Význam slov|Co znamená „stalemate“?|pat|mat|šach|remízová dohoda|V šachu je „stalemate“ pat, přeneseně také mrtvý bod v jednání.
2|Význam slov|Co znamená „thirsty“?|žíznivý|třicetiletý|čtvrteční|hladový|I'm thirsty. = Mám žízeň. Hladový je „hungry“.
2|Význam slov|Co znamená „jealous“?|žárlivý|veselý|želatinový|horlivý|He was jealous of his brother. = Žárlil na svého bratra.
2|Význam slov|Co znamená „drawer“?|zásuvka|kreslicí papír|dluh|průvan|The keys are in the drawer. = Klíče jsou v zásuvce. Průvan je „draught“.
2|Význam slov|Co znamená „scissors“?|nůžky|kleště|nože|břitvy|A pair of scissors = jedny nůžky. Slovo má jen množné číslo.
2|Význam slov|Co znamená „to pretend“?|předstírat|chránit|předpokládat|zabránit|He pretended to be asleep. = Předstíral, že spí.
2|Význam slov|Co znamená „wisdom“?|moudrost|svoboda|vítězství|šířka|„Wise“ = moudrý, „wisdom“ = moudrost.
2|Význam slov|Co znamená „bargain“?|výhodná koupě|zavazadlo|pekárna|člun|This coat was a real bargain. = Ten kabát byla opravdu výhodná koupě.
3|Význam slov|Co znamená „reluctant“?|zdráhavý, neochotný|uvolněný|odolný|lhostejný|He was reluctant to leave. = Nechtělo se mu odejít.
3|Význam slov|Co znamená „conscience“?|svědomí|vědomí|souhlas|věda|„Conscience“ = svědomí. „Consciousness“ = vědomí.
3|Význam slov|Co znamená „to thrive“?|prospívat, vzkvétat|třást se|šetřit|přežívat|Some plants thrive in the shade. = Některým rostlinám se daří ve stínu.
3|Význam slov|Co znamená „shrewd“?|bystrý, prohnaný|hrubý|ostýchavý|rozervaný|A shrewd businessman = bystrý, prohnaný obchodník.
3|Význam slov|Co znamená „ubiquitous“?|všudypřítomný|jedinečný|pochybný|zastaralý|Mobile phones are ubiquitous. = Mobily jsou všude.
3|Význam slov|Co znamená „to dwindle“?|ubývat, zmenšovat se|podvádět|točit se|bydlet|Our savings dwindled. = Naše úspory se tenčily. Podvádět je „swindle“.
3|Význam slov|Co znamená „candid“?|upřímný|kandidát|sladký|opatrný|To be candid, I didn't like it. = Upřímně řečeno, nelíbilo se mi to.
3|Význam slov|Co znamená „gullible“?|důvěřivý, naivní|hltavý|vinný|pružný|He is so gullible, he believes everything. = Je tak důvěřivý, že uvěří všemu.
3|Význam slov|Co znamená „to scrutinise“?|důkladně zkoumat|šrotovat|zašroubovat|kritizovat|The report was closely scrutinised. = Zpráva byla důkladně prozkoumána.
3|Význam slov|Co znamená „frugal“?|skromný, šetrný|křehký|ovocný|plodný|She leads a frugal life. = Žije skromně. Křehký je „fragile“.
3|Význam slov|Co znamená „to linger“?|otálet, zdržovat se|toužit|olizovat|šeptat|The smell lingered for days. = Ten pach se držel celé dny.
3|Význam slov|Co znamená „obsolete“?|zastaralý|absolutní|posedlý|poslušný|Typewriters are now obsolete. = Psací stroje jsou dnes zastaralé.
3|Význam slov|Co znamená „to concede“?|připustit, uznat porážku|zabavit|soustředit se|namítnout|He conceded defeat. = Uznal porážku.
3|Význam slov|Co znamená „meticulous“?|puntičkářský, pečlivý|zázračný|posměšný|nedbalý|She is meticulous in her work. = Ve své práci je puntičkářská.
3|Význam slov|Co znamená „plight“?|svízelná situace|slib|let|přetvářka|The plight of refugees = těžká situace uprchlíků.
3|Význam slov|Co znamená „to flinch“?|ucuknout|ušklíbnout se|hodit|zmocnit se|He didn't even flinch. = Ani neucukl.
3|Význam slov|Co znamená „hindsight“?|zpětný pohled|předvídavost|krátkozrakost|zadní dvorek|With hindsight, it was a mistake. = Zpětně viděno to byla chyba.
3|Význam slov|Co znamená „to forfeit“?|přijít o, propadnout|opevnit|předpovědět|padělat|He forfeited the game by arriving late. = Kvůli pozdnímu příchodu partii kontumačně prohrál.
1|Překlad do angličtiny|Jak se anglicky řekne „vlak“?|train|track|plane|truck|We went by train. = Jeli jsme vlakem.
1|Překlad do angličtiny|Jak se anglicky řekne „hrnek“?|mug|jug|bag|bug|A mug of tea = hrnek čaje. „Jug“ je džbán.
1|Překlad do angličtiny|Jak se anglicky řekne „ryba“?|fish|flesh|fresh|fist|Fish and chips = ryba s hranolky.
1|Překlad do angličtiny|Jak se anglicky řekne „zítra“?|tomorrow|yesterday|today|tonight|See you tomorrow! = Uvidíme se zítra!
1|Překlad do angličtiny|Jak se anglicky řekne „levný“?|cheap|cheep|expensive|chip|„Cheap“ = levný, „expensive“ = drahý.
1|Překlad do angličtiny|Jak se anglicky řekne „unavený“?|tired|tidy|tied|bored|I'm tired. = Jsem unavený. „Tidy“ = uklizený.
1|Překlad do angličtiny|Jak se anglicky řekne „jablko“?|apple|plum|pear|peach|An apple a day keeps the doctor away. = Jablko denně udrží doktora ode dveří.
1|Překlad do angličtiny|Jak se anglicky řekne „dáma“ v šachu?|queen|lady|rook|king|V šachu je dáma „queen“, tedy královna.
1|Překlad do angličtiny|Jak se anglicky řekne „zahrada“?|garden|yard stick|guard|garage|She works in the garden. = Pracuje na zahradě.
1|Překlad do angličtiny|Jak se anglicky řekne „pomalu“?|slowly|quickly|loudly|lowly|Speak slowly, please. = Mluvte prosím pomalu.
2|Překlad do angličtiny|Jak se anglicky řekne „schodiště“?|staircase|suitcase|bookcase|stare|„Staircase“ = schodiště. „Suitcase“ = kufr, „bookcase“ = knihovna (kus nábytku).
2|Překlad do angličtiny|Jak se anglicky řekne „účet“ v restauraci?|bill|beer|count|billet|Could we have the bill, please? = Zaplatíme, prosím.
2|Překlad do angličtiny|Jak se anglicky řekne „oběť“ v šachu (sacrifice)?|a sacrifice|a victim of|an offer up|a donation|A queen sacrifice = oběť dámy. Oběť zločinu je „victim“.
2|Překlad do angličtiny|Jak se anglicky řekne „hlemýžď“?|snail|snake|nail|shell|At a snail's pace = hlemýždím tempem. „Snake“ = had.
2|Překlad do angličtiny|Jak se anglicky řekne „kolega v práci“?|colleague|college|collage|collar|„Colleague“ = kolega. „College“ = vysoká škola.
2|Překlad do angličtiny|Jak se anglicky řekne „zubní pasta“?|toothpaste|toothache|toothbrush|toothpick|„Toothache“ = bolest zubů, „toothbrush“ = kartáček, „toothpick“ = párátko.
2|Překlad do angličtiny|Jak se anglicky řekne „pouště“ (sandy places)?|deserts|desserts|dessert|desertions|„Desert“ = poušť. „Dessert“ (se dvěma s) = zákusek.
2|Překlad do angličtiny|Jak se anglicky řekne „pohodlný“ (třeba gauč)?|comfortable|conformable|comforting|lazybones|A comfortable sofa = pohodlný gauč.
2|Překlad do angličtiny|Jak se anglicky řekne „důkaz“?|evidence|evident|experience|audience|There is no evidence. = Není žádný důkaz. „Audience“ = publikum.
2|Překlad do angličtiny|Jak se anglicky řekne „zkušenost“?|experience|experiment|expedience|expert|Experience is the best teacher. = Zkušenost je nejlepší učitel.
2|Překlad do angličtiny|Jak se anglicky řekne „rozhodčí“ na fotbale?|referee|reference|refuge|judge of|„Referee“ = rozhodčí. V tenise se říká „umpire“.
2|Překlad do angličtiny|Jak se anglicky řekne „zpoždění“?|delay|decay|display|deny|The flight has a two-hour delay. = Let má dvě hodiny zpoždění.
2|Překlad do angličtiny|Jak se anglicky řekne „remíza“ v šachu?|draw|drawer|tram depot|raw|The game ended in a draw. = Partie skončila remízou.
3|Překlad do angličtiny|Jak se anglicky řekne „pokrytec“?|hypocrite|hypothesis|critic|hippo|A hypocrite says one thing and does another. = Pokrytec jedno říká a druhé dělá.
3|Překlad do angličtiny|Jak se anglicky řekne „úplatek“?|bribe|bride|tribe|briefing|He took a bribe. = Vzal úplatek. „Bride“ = nevěsta.
3|Překlad do angličtiny|Jak se anglicky řekne „výtržník“?|hooligan|hologram|housekeeper|holidaymaker|„Hooligan“ = výtržník. „Holidaymaker“ = rekreant.
3|Překlad do angličtiny|Jak se anglicky řekne „hypotéka“?|mortgage|hypothesis|morgue|heritage|They took out a mortgage. = Vzali si hypotéku. „T“ se nevyslovuje.
3|Překlad do angličtiny|Jak se anglicky řekne „zášť“?|grudge|sludge|trudge|judge|To bear a grudge against somebody = chovat vůči někomu zášť.
3|Překlad do angličtiny|Jak se anglicky řekne „předsudek“?|prejudice|precaution|presence|justice|Pride and Prejudice = Pýcha a předsudek.
3|Překlad do angličtiny|Jak se anglicky řekne „vynalézavý“?|inventive|invented|ingenuous|invective|„Inventive“ = vynalézavý. Pozor: „ingenuous“ = bezelstný, „ingenious“ = důmyslný.
3|Překlad do angličtiny|Jak se anglicky řekne „mravenec“?|ant|aunt|hornet|wasp|„Ant“ = mravenec, „aunt“ = teta, „hornet“ = sršeň, „wasp“ = vosa.
3|Překlad do angličtiny|Jak se anglicky řekne „spiknutí“?|conspiracy|inspiration|constipation|conscription|A conspiracy theory = konspirační teorie. „Conscription“ = branná povinnost.
3|Překlad do angličtiny|Jak se anglicky řekne „střídmý, umírněný“?|moderate|modern|modest looking|mortal|Moderate drinking = střídmé pití.
1|Synonyma|Which word means the same as "big"?|large|tiny|narrow|short|Big = large = velký. „Tiny“ = maličký.
1|Synonyma|Which word means the same as "quick"?|fast|late|slow|quiet|Quick = fast = rychlý. „Quiet“ = tichý.
1|Synonyma|Which word means the same as "to begin"?|to start|to stop|to become|to stay|Begin = start = začít.
1|Synonyma|Which word means the same as "ill"?|sick|well|hill|strong|Ill = sick = nemocný.
1|Synonyma|Which word means the same as "to shut"?|to close|to shout|to open|to shoot|Shut = close = zavřít.
2|Synonyma|Which word means the same as "to purchase"?|to buy|to sell|to follow|to steal|Purchase = formální výraz pro koupit.
2|Synonyma|Which word means the same as "enormous"?|huge|normal|noisy|tiny|Enormous = huge = obrovský.
2|Synonyma|Which word means the same as "to assist"?|to help|to insist|to sit|to resist|Assist = help = pomáhat.
2|Synonyma|Which word means the same as "wealthy"?|rich|healthy|weak|poor|Wealthy = rich = bohatý. „Healthy“ = zdravý.
2|Synonyma|Which word means the same as "rarely"?|seldom|often|really|always|Rarely = seldom = zřídka.
2|Synonyma|Which word means the same as "to repair"?|to mend|to break|to prepare|to repeat|Repair = mend = opravit.
2|Synonyma|Which word means the same as "peculiar"?|strange|ordinary|popular|pretty|Peculiar = strange = zvláštní, podivný.
2|Synonyma|Which word means the same as "brave"?|courageous|cowardly|rude|bright|Brave = courageous = statečný.
3|Synonyma|Which word means the same as "to abandon"?|to desert|to ban|to adopt|to embrace|Abandon = desert = opustit.
3|Synonyma|Which word means the same as "diligent"?|hard-working|lazy|delicate|intelligent|Diligent = pilný, pracovitý.
3|Synonyma|Which word means the same as "brief" (about a speech)?|concise|lengthy|briefed|boring|Brief = concise = stručný. „Lengthy“ = zdlouhavý.
3|Synonyma|Which word means the same as "to conceal"?|to hide|to reveal|to cancel|to heal|Conceal = hide = skrýt.
3|Synonyma|Which word means the same as "furious"?|livid|cheerful|curious|lenient|Furious = livid = rozzuřený.
3|Synonyma|Which word means the same as "to loathe"?|to detest|to adore|to load|to lend|Loathe = detest = nesnášet.
3|Synonyma|Which word means the same as "tedious"?|tiresome|thrilling|tidy|tender|Tedious = tiresome = únavný, nudný.
3|Synonyma|Which word means the same as "feasible"?|achievable|impossible|visible|flexible|Feasible = achievable = proveditelný.
1|Opaky|What is the opposite of "full"?|empty|fool|heavy|filled|Full = plný, empty = prázdný.
1|Opaky|What is the opposite of "early"?|late|yearly|soon|first|Early = brzy, late = pozdě.
1|Opaky|What is the opposite of "to remember"?|to forget|to remind|to recall|to forgive|Remember = pamatovat si, forget = zapomenout.
1|Opaky|What is the opposite of "cheap"?|expensive|low-cost|poor|small|Cheap = levný, expensive = drahý.
2|Opaky|What is the opposite of "guilty"?|innocent|gilded|ashamed|criminal|Guilty = vinný, innocent = nevinný.
2|Opaky|What is the opposite of "to refuse"?|to accept|to reject|to except|to deny|Refuse = odmítnout, accept = přijmout.
2|Opaky|What is the opposite of "shallow"?|deep|low|hollow|narrow|Shallow = mělký, deep = hluboký.
2|Opaky|What is the opposite of "polite"?|rude|kind|political|police|Polite = zdvořilý, rude = hrubý.
2|Opaky|What is the opposite of "victory"?|defeat|triumph|defence|winner|Victory = vítězství, defeat = porážka.
3|Opaky|What is the opposite of "scarce"?|abundant|scary|rare|scarcely|Scarce = vzácný, nedostatkový, abundant = hojný.
3|Opaky|What is the opposite of "to praise"?|to criticise|to price|to compliment|to applaud|Praise = chválit, criticise = kritizovat.
3|Opaky|What is the opposite of "humble"?|arrogant|modest|humid|meek|Humble = pokorný, arrogant = povýšený.
3|Opaky|What is the opposite of "to expand"?|to shrink|to extend|to explode|to grow|Expand = rozpínat se, shrink = scvrknout se.
3|Opaky|What is the opposite of "transparent"?|opaque|clear|apparent|see-through|Transparent = průhledný, opaque = neprůhledný.
1|Doplňte slovíčko|Napište anglicky: „kočka“|=cat/a cat|A cat has nine lives. = Kočka má devět životů.
1|Doplňte slovíčko|Napište anglicky: „kniha“|=book/a book|I'm reading a book. = Čtu knihu.
1|Doplňte slovíčko|Napište anglicky: „mléko“|=milk|Would you like some milk? = Dáte si mléko?
1|Doplňte slovíčko|Napište anglicky: „pondělí“|=Monday|Dny v týdnu se v angličtině píšou s velkým písmenem.
1|Doplňte slovíčko|Napište anglicky: „okno“|=window/a window|Open the window, please. = Otevřete prosím okno.
1|Doplňte slovíčko|Napište anglicky: „král“|=king/a king/the king|The king is in check. = Král je v šachu.
1|Doplňte slovíčko|Napište anglicky číslovku: „čtyřicet“|=forty|Pozor na pravopis: „forty“ je bez „u“, i když „four“ ho má.
1|Doplňte slovíčko|Napište anglicky: „chléb“|=bread|Bread and butter = chleba s máslem.
1|Časy|She ___ (go) to school every day.|=goes|Třetí osoba jednotného čísla: go – goes.
1|Časy|Yesterday we ___ (play) chess.|=played|Pravidelné sloveso v minulém čase: played.
1|Časy|Look! The baby is ___ (sleep).|=sleeping|Děj probíhající právě teď: is + -ing.
1|Časy|He ___ (have) two brothers and a sister.|=has|Třetí osoba jednotného čísla slovesa „have“ je „has“.
1|Nepravidelná slovesa|Last night I ___ (see) a good film.|=saw|See, saw, seen = vidět.
1|Nepravidelná slovesa|We ___ (buy) a new car last year.|=bought|Buy, bought, bought = koupit.
1|Nepravidelná slovesa|She ___ (write) him a letter yesterday.|=wrote|Write, wrote, written = psát.
1|Nepravidelná slovesa|I ___ (eat) too much cake yesterday.|=ate|Eat, ate, eaten = jíst.
1|Množství a shoda|One child, two ___ (child).|=children|Nepravidelné množné číslo: child – children.
1|Množství a shoda|One mouse, three ___ (mouse).|=mice|Nepravidelné množné číslo: mouse – mice.
1|Srovnávání|My brother is ___ (old) than me.|=older|Druhý stupeň krátkých přídavných jmen: old – older.
1|Srovnávání|This is the ___ (good) cake in the world.|=best|Nepravidelné stupňování: good – better – the best.
2|Doplňte slovíčko|Napište anglicky: „sníh“|=snow|Snow is falling. = Padá sníh.
2|Doplňte slovíčko|Napište anglicky: „nůž“|=knife/a knife|Na začátku se „k“ píše, ale nevyslovuje. Množné číslo: knives.
2|Doplňte slovíčko|Napište anglicky: „ostrov“|=island/an island|Písmeno „s“ ve slově „island“ se nevyslovuje.
2|Doplňte slovíčko|Napište anglicky: „středa“|=Wednesday|První „d“ se píše, ale nevyslovuje.
2|Doplňte slovíčko|Napište anglicky: „jazyk“ (v puse)|=tongue/a tongue|„Tongue“ = jazyk v ústech, „language“ = jazyk, kterým mluvíme.
2|Doplňte slovíčko|Napište anglicky: „únor“|=February|Pozor na první „r“: February.
2|Doplňte slovíčko|Napište anglicky: „polštář“ (na spaní)|=pillow/a pillow|„Pillow“ = polštář do postele, „cushion“ = polštářek na gauč.
2|Doplňte slovíčko|Napište anglicky: „vítěz“|=winner/a winner/the winner/victor|The winner takes it all. = Vítěz bere vše.
2|Srovnávání|Today the weather is ___ (bad) than yesterday.|=worse|Nepravidelné stupňování: bad – worse – the worst.
2|Množství a shoda|Two ___ (woman) were waiting outside.|=women|Nepravidelné množné číslo: woman – women.
2|Množství a shoda|He bought two sharp ___ (knife).|=knives|Knife – knives, wife – wives, life – lives.
3|Doplňte slovíčko|Napište anglicky: „svědomí“|=conscience/a conscience|A clear conscience = čisté svědomí. „Consciousness“ = vědomí.
3|Doplňte slovíčko|Napište anglicky: „dotazník“|=questionnaire/a questionnaire|Pozor na pravopis: dvě „n“ a na konci „-aire“.
3|Doplňte slovíčko|Napište anglicky: „blesk“ (za bouřky)|=lightning|„Lightning“ = blesk, bez „e“. „Lightening“ = zesvětlování.
3|Doplňte slovíčko|Napište anglicky: „nutný, nezbytný“ (n…)|=necessary|Pravopis: jedno „c“, dvě „s“.
3|Doplňte slovíčko|Napište anglicky: „rytmus“|=rhythm/a rhythm|Rhythm nemá v pravopise žádnou z běžných samohlásek a, e, i, o, u.
3|Doplňte slovíčko|Napište anglicky: „ubytování“ (a…)|=accommodation/accommodations|Pravopis: dvě „c“ a dvě „m“.
3|Doplňte slovíčko|Napište anglicky: „plukovník“|=colonel/a colonel|Vyslovuje se stejně jako „kernel“.
3|Konjunktiv|I insist that he ___ (be) present. (doplňte jedno slovo)|=be|Po „insist that“ (žádat) je konjunktiv: be.
3|Přací věty|I'd rather you ___ (come) tomorrow instead of today.|=came|„I'd rather“ s jiným podmětem: minulý čas.
3|Gerundium a infinitiv|He is said to have ___ (be) a brilliant player in his youth.|=been|Perfektní infinitiv: to have + příčestí.
3|Gerundium a infinitiv|She objects to ___ (be) treated like a child.|=being|„Object to“ + gerundium.
3|Inverze|Not only ___ he win, but he also set a record. (doplňte jedno slovo)|=did|Po „not only“ na začátku věty následuje inverze s „did“.
3|Inverze|No sooner had we left ___ it began to rain. (doplňte jedno slovo)|=than|„No sooner … than“ = sotva … a už.
3|Spojky|___ spite of his age, he plays tennis every day. (doplňte jedno slovo)|=in|„In spite of“ = navzdory.
3|Podmínkové věty|But ___ your help, I would have lost. (doplňte jedno slovo)|=for|„But for“ = nebýt (něčeho).
3|Podmínkové věty|Had it not ___ for the rain, we would have won. (doplňte jedno slovo)|=been|Had it not been for = nebýt.
`;
const VOCAB = ['Význam slov', 'Překlad do angličtiny', 'Synonyma', 'Opaky', 'Idiomy', 'Falešní přátelé', 'Frázová slovesa', 'Záludná slova'];
const QUESTIONS = QUESTION_LINES.trim().split('\n').map(l => {
  const p = l.split('|'), fill = p[3][0] === '=';
  const q = { level: +p[0], topic: p[1], text: p[2], kind: fill ? 'fill' : VOCAB.includes(p[1]) ? 'voc' : 'gram' };
  if (fill) { q.accept = p[3].slice(1).split('/'); q.why = p[4]; } else { q.options = p.slice(3, 7); q.why = p[7]; }
  // Zadání „Vyberte správnou větu“ se opakuje, a tak se otázka pozná i podle správné odpovědi.
  q.id = q.text.startsWith('Vyberte') ? q.text + ' ' + q.options[0] : q.text;
  return q;
});
