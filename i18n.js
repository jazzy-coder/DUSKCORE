// ===== DUSKCORE LANGUAGE SWITCH (i18n.js) =====
// English <-> Kiswahili for the whole site, without rewriting every page.
//  * The user's choice is saved in localStorage ("dusk_lang") and applied on every page.
//  * Visible text, placeholders, titles, alert()/confirm()/prompt() messages are translated
//    from the dictionary below. Text added later by scripts (lists, news, chat UI) is
//    translated automatically too.
//  * Anything not in the dictionary is left exactly as written (so nothing breaks).
//  * Usage from your own code:  DUSK_I18N.t("Some text")  /  DUSK_I18N.setLang("sw")
// Add new phrases by adding a [english, kiswahili] pair to PAIRS (use {1},{2} for variables).
(function () {
  "use strict";
  var LANGS = { en: "English", sw: "Kiswahili" };
  var STORE_KEY = "dusk_lang";

  var PAIRS = [
["Waiting for players... ({1}/{2})", "Inasubiri wachezaji... ({1}/{2})"],
["All players joined. Match is ready!", "Wachezaji wote wamejiunga. Mechi iko tayari!"],
["This match has ended.", "Mechi hii imeisha."],
["This search expired or was cancelled.", "Utafutaji huu umeisha muda au umeghairiwa."],
["No active match found.", "Hakuna mechi hai iliyopatikana."],
["Back to search", "Rudi kutafuta"],
["Cancel search", "Ghairi utafutaji"],
["Search player", "Tafuta mchezaji"],
["Entering {1} battle...", "Unaingia kwenye vita vya {1}..."],
["Could not load the match. Retrying...", "Imeshindwa kupakia mechi. Inajaribu tena..."],
["Could not load the match.", "Imeshindwa kupakia mechi."],
["Unknown match mode.", "Mode ya mechi haijulikani."],
["Could not cancel: {1}", "Imeshindwa kughairi: {1}"],
["You already have an active match. Taking you to it...", "Tayari una mechi hai. Tunakupeleka huko..."],
["Please enter your PUBG user name (at least 2 characters).", "Tafadhali weka jina lako la PUBG (angalau herufi 2)."],
["Could not start the search: {1}", "Imeshindwa kuanza utafutaji: {1}"],
["Searching for a player for", "Inatafuta mchezaji kwa ajili ya"],
["Coin: {1} | Mode: {2}", "Sarafu: {1} | Mode: {2}"],
["Match {1} | Coin: {2}", "Mechi {1} | Sarafu: {2}"],
["Enter your PUBG user name:", "Weka jina lako la PUBG:"],
["Enter coin type:", "Chagua aina ya sarafu:"],
["Enter mode:", "Chagua mode:"],
["GAME MODE:", "MODE YA MCHEZO:"],
["ROOM CREATOR", "MWENYE CHUMBA"],
["YOU", "WEWE"],
["Team A", "Timu A"],
["Team B", "Timu B"],
["User {1}", "Mchezaji {1}"],

[
"(Profile)",
"(Wasifu)"
],
[
"(opponent: {1})",
"(mpinzani: {1})"
],
[
"/32 | Matches:",
"/32 | Mechi:"
],
[
"0 Players Connected",
"Wachezaji 0 Wameunganishwa"
],
[
"0 Watching Now",
"0 Wanatazama Sasa"
],
[
"11 hours remaining",
"Saa 11 zimebaki"
],
[
"16 Teams Double Elimination",
"Timu 16 Kutolewa Mara Mbili"
],
[
"18 hours remaining",
"Saa 18 zimebaki"
],
[
"1v1 Invite",
"Mwaliko wa 1v1"
],
[
"1v1 Match",
"Mechi ya 1v1"
],
[
"2 hours remaining",
"Saa 2 zimebaki"
],
[
"23 hours remaining",
"Saa 23 zimebaki"
],
[
"4th Place",
"Nafasi ya 4"
],
[
"5th Place",
"Nafasi ya 5"
],
[
"A: Race with Unknown Player",
"A: Shindana na Mchezaji Asiyejulikana"
],
[
"AI Match Resolver — reads screenshots automatically",
"AI Match Resolver — inasoma screenshots kiotomatiki"
],
[
"START SCREEN RECORDING",
"ANZA KUREKODI KIOO"
],
[
"Accept",
"Kubali"
],
[
"Account",
"Akaunti"
],
[
"Active Profile",
"Wasifu Unaotumika"
],
[
"Active System Season",
"Msimu wa Mfumo Unaotumika"
],
[
"Add to Cart",
"Weka Kikapuni"
],
[
"After Match: Upload Results",
"Baada ya Mechi: Pakia Matokeo"
],
[
"After login, you may be required to verify your email before accessing the dashboard.",
"Baada ya kuingia, huenda ukahitajika kuthibitisha barua pepe yako kabla ya kufikia dashibodi."
],
[
"After signing up, you will receive an email verification link before accessing your dashboard.",
"Baada ya kujisajili, utapokea kiungo cha kuthibitisha barua pepe kabla ya kufikia dashibodi yako."
],
[
"Account not found.",
"Akaunti haikupatikana."
],
[
"Alive",
"Hai"
],
[
"All",
"Zote"
],
[
"All Products",
"Bidhaa Zote"
],
[
"Already have an account?",
"Tayari una akaunti?"
],
[
"Amount to Convert:",
"Kiasi cha Kubadilisha:"
],
[
"Check your network and try again 🔌",
"Angalia mtandao wako na ujaribu tena 🔌"
],
[
"Anonymous Player",
"Mchezaji Asiyejulikana"
],
[
"Appears to winner",
"Inaonekana kwa mshindi"
],
[
"Archived to Profile",
"Imehifadhiwa kwenye Wasifu"
],
[
"Are you sure you want to log out?",
"Una uhakika unataka kutoka?"
],
[
"Arena Lobby",
"Lobi ya Uwanja"
],
[
"Asphalt 9 Special Tournament (Hyper Race)",
"Mashindano Maalum ya Asphalt 9 (Hyper Race)"
],
[
"Attach a screenshot before submitting",
"Ambatisha picha ya skrini kabla ya kutuma"
],
[
"Attach result screenshot",
"Ambatisha picha ya skrini ya matokeo"
],
[
"Attach screenshot to submit",
"Ambatisha picha ya skrini ili kutuma"
],
[
"Auto-loop error",
"Hitilafu ya auto-loop"
],
[
"Avatar",
"Picha ya wasifu"
],
[
"B: Race with Friends",
"B: Shindana na Marafiki"
],
[
"BATTLE",
"VITA"
],
[
"BATTLE SQUADS MATCH",
"MECHI YA VIKOSI VYA VITA"
],
[
"Change photo",
"Badili picha"
],
[
"No news or announcements for E-Football yet...",
"Bado hakuna habari au matangazo ya E-Football kwa sasa..."
],
[
"No Chess news yet...",
"Bado hakuna habari za Chess kwa sasa..."
],
[
"No new announcements or news for PUBG Mobile yet...",
"Bado hakuna matangazo au habari mpya za PUBG Mobile kwa sasa..."
],
[
"No new announcements or racing news yet...",
"Bado hakuna matangazo au habari mpya za mbio kwa sasa..."
],
[
"You haven't won any trophies yet",
"Bado haujashinda trophies"
],
[
"It's still early! Wait for the first 10 minutes of the match to pass.",
"Bado ni mapema! Subiri dakika 10 za mwanzo za mechi zipite."
],
[
"Battle Arena Records",
"Rekodi za Uwanja wa Vita"
],
[
"Products",
"Bidhaa"
],
[
"The best gaming products — games, hardware, and accessories at prices that fit your budget.",
"Bidhaa za gaming bora zaidi — games, hardware, na accessories kwa bei ambazo zinalingana na nafasi yako."
],
[
"Blue",
"Bluu"
],
[
"Blue Amount",
"Kiasi cha Bluu"
],
[
"Blue Bracket",
"Ratiba ya Bluu"
],
[
"Blue Coin (1 = 500 TSH)",
"Sarafu ya Bluu (1 = 500 TSH)"
],
[
"Blue Coin (500 TSH)",
"Sarafu ya Bluu (500 TSH)"
],
[
"Blue Coin 🔵",
"Sarafu ya Bluu 🔵"
],
[
"Blue Coins",
"Sarafu za Bluu"
],
[
"Blue Finals",
"Fainali za Bluu"
],
[
"Blue Quarters",
"Robo Fainali za Bluu"
],
[
"Blue R1",
"Raundi ya 1 ya Bluu"
],
[
"Blue Semis",
"Nusu Fainali za Bluu"
],
[
"Blue Zone",
"Eneo la Bluu"
],
[
"Boarding the Plane",
"Kupanda Ndege"
],
[
"Click to copy Room Code",
"Bofya kunakili Room Code"
],
[
"Press the button above to start...",
"Bonyeza button hapo juu kuanza..."
],
[
"Broadcast Notice:",
"Taarifa ya Matangazo:"
],
[
"CHESS TOURNAMENT LEADERBOARD",
"JEDWALI LA VIONGOZI WA MASHINDANO YA CHESS"
],
[
"CONTINUE",
"ENDELEA"
],
[
"CREATE 1V1 PARTY",
"UNDA PATI YA 1V1"
],
[
"CREATE LOBBY",
"UNDA LOBI"
],
[
"CREATE TEAM LOBBY",
"UNDA LOBI YA TIMU"
],
[
"Calculate Total",
"Kokotoa Jumla"
],
[
"Cancel",
"Ghairi"
],
[
"Cannot upload — no race row loaded",
"Haiwezi kupakia — hakuna safu ya mbio iliyopakiwa"
],
[
"Cart",
"Kikapu"
],
[
"Choose a photo, crop it, then save",
"Chagua picha, ikata, kisha uhifadhi"
],
[
"Challenge your mind with Chess.com...",
"Changamsha akili yako na Chess.com..."
],
[
"Championship",
"Ubingwa"
],
[
"Championship Match",
"Mechi ya Ubingwa"
],
[
"Charged automatically on top of your selected Battle Token. All lobbies on DUSKCORE are paid — no free entries.",
"Hutozwa kiotomatiki juu ya Battle Token uliyochagua. Lobi zote kwenye DUSKCORE ni za kulipia — hakuna kuingia bure."
],
[
"Chess.com Global League - Season Semi-Finals",
"Ligi ya Kimataifa ya Chess.com - Nusu Fainali za Msimu"
],
[
"Code: {1}",
"Msimbo: {1}"
],
[
"Coin Conversion",
"Ubadilishaji wa Sarafu"
],
[
"Confirm & Pay 1 Coin",
"Thibitisha na Lipa Sarafu 1"
],
[
"Connecting to Supabase data streams...",
"Inaunganisha na mitiririko ya data ya Supabase..."
],
[
"Continue",
"Endelea"
],
[
"Copy",
"Nakili"
],
[
"Create DUSKCORE Account",
"Fungua Akaunti ya DUSKCORE"
],
[
"Create Private Battle",
"Unda Vita vya Kibinafsi"
],
[
"Creating Account...",
"Inafungua Akaunti..."
],
[
"Crew Race",
"Mbio za Kikundi"
],
[
"Crop preview",
"Hakiki ya kukata"
],
[
"Custom Room Link / Host Code",
"Kiungo cha Chumba Maalum / Msimbo wa Mwenyeji"
],
[
"DEPOSIT REQUEST",
"OMBI LA KUWEKA PESA"
],
[
"DUSK ARENA • PUBG MOBILE LOBBY SIMULATION",
"DUSK ARENA • MFANO WA LOBI YA PUBG MOBILE"
],
[
"DUSK ARENA • PUBG MOBILE SURVIVAL HUD SIMULATION",
"DUSK ARENA • MFANO WA HUD YA KUOKOKA YA PUBG MOBILE"
],
[
"DUSK MIND - AI Match Resolver",
"DUSK MIND - Mtatuzi wa Mechi wa AI"
],
[
"DUSKCOIN WALLET",
"POCHI YA DUSKCOIN"
],
[
"DUSKCORE - 16 Teams Double Elimination",
"DUSKCORE - Timu 16 Kutolewa Mara Mbili"
],
[
"DUSKCORE - 8 Teams Double Elimination",
"DUSKCORE - Timu 8 Kutolewa Mara Mbili"
],
[
"DUSKCORE - Asphalt 9 Hub",
"DUSKCORE - Kituo cha Asphalt 9"
],
[
"DUSKCORE - Asphalt 9 Tournaments",
"DUSKCORE - Mashindano ya Asphalt 9"
],
[
"DUSKCORE - COMMUNITY PLATFORM",
"DUSKCORE - JUKWAA LA JAMII"
],
[
"DUSKCORE - Chess Hub",
"DUSKCORE - Kituo cha Chess"
],
[
"DUSKCORE - Chess Leaderboard",
"DUSKCORE - Jedwali la Viongozi la Chess"
],
[
"DUSKCORE - Chess Match",
"DUSKCORE - Mechi ya Chess"
],
[
"DUSKCORE - Chess.com Tournaments",
"DUSKCORE - Mashindano ya Chess.com"
],
[
"DUSKCORE - Coin Deposit",
"DUSKCORE - Uwekaji wa Sarafu"
],
[
"DUSKCORE - DASHBOARD",
"DUSKCORE - DASHIBODI"
],
[
"DUSKCORE - Double Elimination",
"DUSKCORE - Kutolewa Mara Mbili"
],
[
"DUSKCORE - Efootball Hub",
"DUSKCORE - Kituo cha Efootball"
],
[
"DUSKCORE - Efootball tournaments",
"DUSKCORE - Mashindano ya Efootball"
],
[
"DUSKCORE - GAME HISTORY",
"DUSKCORE - HISTORIA YA MICHEZO"
],
[
"DUSKCORE - Gaming Platform",
"DUSKCORE - Jukwaa la Gaming"
],
[
"DUSKCORE - Internal Transfer",
"DUSKCORE - Uhamisho wa Ndani"
],
[
"DUSKCORE - LIVE Stream & Camera",
"DUSKCORE - Matangazo ya LIVE na Kamera"
],
[
"DUSKCORE - Live Race",
"DUSKCORE - Mbio za Live"
],
[
"DUSKCORE - Login",
"DUSKCORE - Ingia"
],
[
"DUSKCORE - Multi-Game Billboard",
"DUSKCORE - Bango la Michezo Mbalimbali"
],
[
"DUSKCORE - PUBG Mobile Hub",
"DUSKCORE - Kituo cha PUBG Mobile"
],
[
"DUSKCORE - PUBG Mobile Tournaments",
"DUSKCORE - Mashindano ya PUBG Mobile"
],
[
"DUSKCORE - PvP Match",
"DUSKCORE - Mechi ya PvP"
],
[
"DUSKCORE - Quick Match",
"DUSKCORE - Mechi ya Haraka"
],
[
"DUSKCORE - Sign Up",
"DUSKCORE - Jisajili"
],
[
"DUSKCORE - Single Knockout",
"DUSKCORE - Mtoano Mmoja"
],
[
"DUSKCORE - Tournament Teams",
"DUSKCORE - Timu za Mashindano"
],
[
"DUSKCORE - Withdrawal",
"DUSKCORE - Toa Pesa"
],
[
"DUSKCORE DASHBOARD",
"DASHIBODI YA DUSKCORE"
],
[
"DUSKCORE DEPOSIT",
"WEKA PESA DUSKCORE"
],
[
"DUSKCORE GAMING PLATFORM",
"JUKWAA LA GAMING LA DUSKCORE"
],
[
"DUSKCORE Grand Cup",
"Kombe Kuu la DUSKCORE"
],
[
"DUSKCORE Live Recorder",
"Kinasa Live cha DUSKCORE"
],
[
"DUSKCORE Quick Race",
"Mbio za Haraka za DUSKCORE"
],
[
"DUSKCORE SECURE RECORDER",
"KINASA SALAMA CHA DUSKCORE"
],
[
"DUSKCORE TOURNAMENT",
"MASHINDANO YA DUSKCORE"
],
[
"DUSKCORE TOURNAMENTS — MATCH PVP: A vs B",
"MASHINDANO YA DUSKCORE — MECHI YA PVP: A dhidi ya B"
],
[
"DUSKCORE Tournament",
"Mashindano ya DUSKCORE"
],
[
"DUSKCORE Ultimate PvP Arena Showdown - Live Match",
"DUSKCORE Pambano la Mwisho la PvP Uwanjani - Mechi ya Live"
],
[
"DUSKCORE is a modern gaming platform that connects players worldwide. Compete in tournaments, quick matches, and community battles while earning rewards through the coin system. This platform is built for a futuristic competitive gaming experience.",
"DUSKCORE ni jukwaa la kisasa la gaming linalounganisha wachezaji duniani kote. Shindana katika mashindano, mechi za haraka, na vita vya jamii huku ukipata zawadi kupitia mfumo wa sarafu. Jukwaa hili limejengwa kwa uzoefu wa kisasa wa ushindani wa gaming."
],
[
"DUSKCORE · TOURNAMENT SERIES",
"DUSKCORE · MFULULIZO WA MASHINDANO"
],
[
"DUSKCORE — Champions",
"DUSKCORE — Mabingwa"
],
[
"DUSKCORE — Gaming Marketplace",
"DUSKCORE — Soko la Gaming"
],
[
"DUSKCORE — Match Verdict",
"DUSKCORE — Hukumu ya Mechi"
],
[
"DUSKCORE — Profile",
"DUSKCORE — Wasifu"
],
[
"Damage",
"Madhara"
],
[
"Dashboard",
"Dashibodi"
],
[
"Database Error: {1}",
"Hitilafu ya Hifadhidata: {1}"
],
[
"Debug Console",
"Konsoli ya Utatuzi"
],
[
"Declare the Winner",
"Tangaza Mshindi"
],
[
"Delete this message?",
"Futa ujumbe huu?"
],
[
"Deploy Lobby Invites",
"Tuma Mialiko ya Lobi"
],
[
"Details: {1}",
"Maelezo: {1}"
],
[
"Don't have an account?",
"Huna akaunti?"
],
[
"Double Elimination - Two Independent 16-Team Brackets",
"Kutolewa Mara Mbili - Ratiba Mbili Huru za Timu 16"
],
[
"Dusk Balance Inventory",
"Orodha ya Salio la Dusk"
],
[
"DuskCore — Match PvP",
"DuskCore — Mechi ya PvP"
],
[
"Duskcore // Match Verdict",
"Duskcore // Hukumu ya Mechi"
],
[
"Efootball Quick Match PvP - Player1 vs Player2",
"Mechi ya Haraka ya Efootball PvP - Player1 dhidi ya Player2"
],
[
"Elite Masters Invitational",
"Mwaliko wa Elite Masters"
],
[
"Email Address",
"Anwani ya Barua Pepe"
],
[
"Enter",
"Ingiza"
],
[
"Enter Custom Room Host Code",
"Ingiza Msimbo wa Mwenyeji wa Chumba Maalum"
],
[
"Enter DUSKCODE",
"Ingiza DUSKCODE"
],
[
"Enter Efootball Room Code",
"Ingiza Room Code ya Efootball"
],
[
"Enter Match Code (e.g. CH-77)",
"Ingiza Msimbo wa Mechi (mf. CH-77)"
],
[
"Enter Receiver DUSKCODE",
"Ingiza DUSKCODE ya Mpokeaji"
],
[
"Enter amount",
"Ingiza kiasi"
],
[
"Enter amount of coins",
"Ingiza kiasi cha sarafu"
],
[
"Enter match code!",
"Ingiza msimbo wa mechi!"
],
[
"Error connecting to terminal logs.",
"Hitilafu ya kuunganisha na kumbukumbu za terminal."
],
[
"Error: {1}",
"Hitilafu: {1}"
],
[
"Export CSV",
"Pakua CSV"
],
[
"Export JSON",
"Pakua JSON"
],
[
"FEE",
"ADA"
],
[
"FETCHING...",
"INAPAKIA..."
],
[
"FRIENDS ROOM",
"CHUMBA CHA MARAFIKI"
],
[
"Failed to load race:",
"Imeshindwa kupakia mbio:"
],
[
"Failed to seal verdict:",
"Imeshindwa kuthibitisha hukumu:"
],
[
"Failed to submit:",
"Imeshindwa kutuma:"
],
[
"File selected:",
"Faili imechaguliwa:"
],
[
"Fee: {1} {2} | Match ID: #{3}",
"Ada: {1} {2} | Kitambulisho cha Mechi: #{3}"
],
[
"Feel the adrenaline rush in Asphalt 9...",
"Sikia msisimko wa adrenaline katika Asphalt 9..."
],
[
"File shared",
"Faili imeshirikiwa"
],
[
"Finals",
"Fainali"
],
[
"Financial Node Inventory",
"Orodha ya Nodi za Kifedha"
],
[
"Find Active Lobby",
"Tafuta Lobi Inayotumika"
],
[
"Find Opponent",
"Tafuta Mpinzani"
],
[
"Finish Point 80",
"Pointi ya Kumaliza 80"
],
[
"Flash Sale",
"Punguzo la Ghafla"
],
[
"Format: {1}\\n",
"Muundo: {1}\\n"
],
[
"From:",
"Kutoka:"
],
[
"GAME SITE",
"TOVUTI YA MCHEZO"
],
[
"GRAND",
"KUU"
],
[
"Game Identity:",
"Utambulisho wa Mchezo:"
],
[
"Game: PUBG MOBILE",
"Mchezo: PUBG MOBILE"
],
[
"Gamertag Identity",
"Utambulisho wa Gamertag"
],
[
"Games",
"Michezo"
],
[
"Gaming Marketplace Tanzania",
"Soko la Gaming Tanzania"
],
[
"Gemini API error:",
"Hitilafu ya Gemini API:"
],
[
"Global Score Ranking",
"Orodha ya Alama za Dunia"
],
[
"Go to Dashboard",
"Nenda kwenye Dashibodi"
],
[
"Grand Final",
"Fainali Kuu"
],
[
"HALL OF CHAMPIONS",
"UKUMBI WA MABINGWA"
],
[
"Hello! I want to buy: *{1}* — Price: {2}",
"Habari! Nataka kununua: *{1}* — Bei: {2}"
],
[
"No Champions Data",
"Hakuna Data ya Mabingwa"
],
[
"No products here",
"Hakuna bidhaa hapa"
],
[
"No products at the moment",
"Hakuna bidhaa kwa sasa"
],
[
"No match history found in this section.",
"Hakuna historia ya mechi zilizopatikana kwenye kipengele hiki."
],
[
"No jobs",
"Hakuna kazi"
],
[
"No match found. Go back to Quick Match to find an opponent.",
"Hakuna mechi iliyopatikana. Rudi kwenye Quick Match kutafuta mpinzani."
],
[
"No participants.",
"Hakuna participants."
],
[
"There is currently no row with a screenshot that has no result.",
"Hakuna row yenye screenshot isiyokuwa na result kwa sasa."
],
[
"No players in this tournament",
"Hakuna wacheza tournament hii"
],
[
"No players in this tier.",
"Hakuna wachezaji kwenye daraja hili."
],
[
"No players in the database.",
"Hakuna wachezaji kwenye database."
],
[
"Not enough opponents found. Try again later.",
"Hakuna wapinzani wa kutosha waliopatikana. Jaribu tena baadaye."
],
[
"No wave scheduled for you",
"Hakuna wave iliyopangwa kwako"
],
[
"No other wave scheduled",
"Hakuna wave nyingine iliyopangwa"
],
[
"None.",
"Hakuna."
],
[
"There are no participants in this tournament",
"Hamna washiriki katika tournament hii"
],
[
"Hardware",
"Vifaa"
],
[
"Health",
"Afya"
],
[
"This cannot be refunded!",
"Hii haiwezi kurudishwa!"
],
[
"Error while joining. Try again.",
"Hitilafu wakati wa kujiunga. Jaribu tena."
],
[
"Error while connecting players.",
"Hitilafu wakati wa kuunganisha wachezaji."
],
[
"Connection error.",
"Hitilafu ya Muunganisho."
],
[
"Data error",
"Hitilafu ya data"
],
[
"Connection error",
"Hitilafu ya muunganisho"
],
[
"You don't have enough {1} coins!",
"Huna coin ya kutosha ya aina ya {1}!"
],
[
"Not enough coins! Your current {1} balance is only {2}.",
"Huna coins za kutosha! Salio lako la sasa la {1} ni {2} tu."
],
[
"You don't have enough coins of",
"Huna sarafu za kutosha za"
],
[
"You can't swap the same type!",
"Huwezi kubadilisha aina ile ile!"
],
[
"You can't invite yourself!",
"Huwezi kujialika mwenyewe!"
],
[
"You can't send coins to yourself!",
"Huwezi kujitumia coins wewe mwenyewe!"
],
[
"You can't add yourself to your own list!",
"Huwezi kujiweka kwenye orodha yako mwenyewe!"
],
[
"Tournament ID not found",
"ID ya Tournament haipatikani"
],
[
"INITIALIZE COMBAT",
"ANZA MAPAMBANO"
],
[
"If you need any help, contact us through our official platforms below:",
"Ukihitaji msaada wowote, wasiliana nasi kupitia majukwaa yetu rasmi hapa chini:"
],
[
"Failed to fetch information...",
"Imefeli kuleta habari..."
],
[
"Failed to download image:",
"Imefeli kupakua picha:"
],
[
"Copied ✓",
"Imenakiliwa ✓"
],
[
"Added to cart!",
"Imeongezwa kwenye cart!"
],
[
"Failed to save P_Name. Try again.",
"Imeshindikana kuhifadhi P_Name. Jaribu tena."
],
[
"Failed to get your schedule",
"Imeshindikana kupata ratiba yako"
],
[
"Failed to send notification. Try again.",
"Imeshindikana kutuma taarifa. Jaribu tena."
],
[
"Failed to start the game:",
"Imeshindwa kuanza mchezo:"
],
[
"Failed to save:",
"Imeshindwa kuhifadhi:"
],
[
"Failed to get tournament information",
"Imeshindwa kupata taarifa za tournament"
],
[
"Failed to get participants",
"Imeshindwa kupata washiriki"
],
[
"Failed to deduct coins",
"Imeshindwa kupunguza coins"
],
[
"Failed to register:",
"Imeshindwa kuregister:"
],
[
"Failed to identify your account. Try logging in again.",
"Imeshindwa kutofautisha akaunti yako. Jaribu kulogin tena."
],
[
"Failed to connect to the server. Please try again later.",
"Imeshindwa kuunganisha kwenye seva. Tafadhali jaribu tena baadae."
],
[
"Sent ✔️",
"Imetumwa ✔️"
],
[
"Starting scan",
"Inaanza kuchanganua"
],
[
"Loading Champions...",
"Inapakia Mabingwa..."
],
[
"Loading products...",
"Inapakia bidhaa..."
],
[
"Loading the latest news from Supabase...",
"Inapakia habari za hivi punde kutoka Supabase..."
],
[
"Loading football news from Supabase...",
"Inapakia habari za soka kutoka Supabase..."
],
[
"Loading your match history from the system...",
"Inapakia historia ya mechi zako kutoka kwenye mfumo..."
],
[
"Loading matches...",
"Inapakia mechi..."
],
[
"Loading image...",
"Inapakia picha..."
],
[
"Loading screenshot...",
"Inapakia screenshot..."
],
[
"Loading battle information from Supabase...",
"Inapakia taarifa za mapambano kutoka Supabase..."
],
[
"Loading match information...",
"Inapakia taarifa za match..."
],
[
"Loading race information from Supabase...",
"Inapakia taarifa za mbio kutoka Supabase..."
],
[
"Loading...",
"Inapakia..."
],
[
"Waiting for opponent...",
"Inasubiri mpinzani..."
],
[
"Searching for opponent...",
"Inatafuta opponent..."
],
[
"Searching for match information...",
"Inatafuta taarifa za mechi..."
],
[
"Searching for tournament information...",
"Inatafuta taarifa za tournament..."
],
[
"Searching for your wave...",
"Inatafuta wave yako..."
],
[
"Creating Lobby...",
"Inaunda Lobby..."
],
[
"Enter your name!",
"Ingiza jina lako!"
],
[
"Initializing...",
"Inaanza..."
],
[
"Instagram Page",
"Ukurasa wa Instagram"
],
[
"Inventory",
"Mali"
],
[
"JOIN TOURNAMENT",
"JIUNGE NA SHINDANO"
],
[
"Try another category",
"Jaribu category nyingine"
],
[
"Get ready to jump and choose your landing spot",
"Jitayarishe kuruka na kuchagua landing spot yako"
],
[
"Join \"{1}\"?",
"Jiunge na \"{1}\"?"
],
[
"Join \"{1}\"?\\nFee: {2} {3}",
"Jiunge na \"{1}\"?\\nFee: {2} {3}"
],
[
"Join Grid & Pay 1 Coin",
"Jiunge na Gridi na Lipa Sarafu 1"
],
[
"About to jump...",
"Karibu kuruka..."
],
[
"Amount to withdraw",
"Kiasi cha kutoa"
],
[
"The amount is too small!",
"Kiasi ni kidogo!"
],
[
"Earn points with every purchase!",
"Kila nunua unapata pointi!"
],
[
"Kill Feed",
"Matukio ya Mauaji"
],
[
"Kills",
"Mauaji"
],
[
"Knockout Bracket",
"Ratiba ya Mtoano"
],
[
"Known",
"Inajulikana"
],
[
"There was a problem saving the schedule to the system.",
"Kuna tatizo kuokoa ratiba kwenye mfumo."
],
[
"LAUNCH 1V1",
"ANZISHA 1V1"
],
[
"LAUNCH MULTIPLAYER",
"ANZISHA WACHEZAJI WENGI"
],
[
"LIVE SCORE",
"ALAMA ZA LIVE"
],
[
"LOADING ENGINE...",
"INAPAKIA INJINI..."
],
[
"LOADING...",
"INAPAKIA..."
],
[
"All lines are complete! The knockout stage is coming...",
"Laini zote zimekamilika! Knockout stage inakuja..."
],
[
"Leave Squad",
"Acha Kikosi"
],
[
"Level 3 Gear Progress",
"Maendeleo ya Vifaa vya Kiwango cha 3"
],
[
"Lineup ready — race can begin",
"Safu iko tayari — mbio zinaweza kuanza"
],
[
"Live Race Matrix",
"Matrix ya Mbio za Live"
],
[
"Loading leaderboard...",
"Inapakia jedwali la viongozi..."
],
[
"Loading race…",
"Inapakia mbio…"
],
[
"Loading system logs...",
"Inapakia kumbukumbu za mfumo..."
],
[
"Lobby Connected ({1}):",
"Lobby Imeunganishwa ({1}):"
],
[
"Lobby Creation Fee: 1 Red Coin",
"Ada ya Kuunda Lobby: Sarafu 1 Nyekundu"
],
[
"Lobby [{1}] is ready! It has also been sent to the PUBG Mobile Community Room.",
"Lobby [{1}] ipo tayari! Imetumwa pia kwenye PUBG Mobile Community Room."
],
[
"Log In",
"Ingia"
],
[
"Log Out",
"Toka"
],
[
"Login",
"Ingia"
],
[
"Login Failed:",
"Kuingia Kumeshindwa:"
],
[
"Login Successful! Welcome,",
"Umeingia Kikamilifu! Karibu,"
],
[
"Login to DUSKCORE",
"Ingia kwenye DUSKCORE"
],
[
"Loyalty Points",
"Pointi za Uaminifu"
],
[
"PLAYER: @{1}",
"MCHEZAJI: @{1}"
],
[
"MATCH STARTS IN",
"MECHI INAANZA BAADA YA"
],
[
"GUEST DECLINED - TRY AGAIN",
"MGENI ALIKATAA - JARIBU TENA"
],
[
"MATCH TIME IS UP",
"MUDA WA MECHI UMEISHA"
],
[
"REMAINING MATCH TIME",
"MUDA WA MECHI UNAOBAKI"
],
[
"Secure Payment",
"Malipo Salama"
],
[
"Map",
"Ramani"
],
[
"Match Framework:",
"Mfumo wa Mechi:"
],
[
"Match Starting In",
"Mechi Inaanza Baada ya"
],
[
"Match {1}",
"Mechi {1}"
],
[
"Matches/Player",
"Mechi/Mchezaji"
],
[
"Matches/Wave",
"Mechi/Wave"
],
[
"Results uploaded successfully!",
"Matokeo yamepakiwa kikamilifu!"
],
[
"Matrix Points",
"Pointi za Matrix"
],
[
"Process completed successfully! Your file name:",
"Mchakato Umekamilika kikamilifu! Jina la faili lako:"
],
[
"Player [ {1} ] opened a friends Team Lobby ({2}) and staked 1 {3} Coin!",
"Mchezaji [ {1} ] amefungua Team Lobby ya marafiki ({2}) na kuweka dau la 1 {3} Coin!"
],
[
"Player [ {1} ] permanently saved the Live Stream video: \"{2}\". This video will no longer be deleted by the system after 24 hours.",
"Mchezaji [ {1} ] amehifadhi kudumu video ya Live Stream: \"{2}\". Video hii sasa haitafutwa na mfumo baada ya masaa 24."
],
[
"Player [ {1} ] entered a 1v1 Race against [ {2} ] in Room [ {3} ] with a stake of 1 {4} Coin!",
"Mchezaji [ {1} ] ameingia 1v1 Race dhidi ya [ {2} ] katika Room [ {3} ] kwa dau la 1 {4} Coin!"
],
[
"Player [ {1} ] joined the Multiplayer Grid in Lobby [ {2} ] using 1 {3} Coin!",
"Mchezaji [ {1} ] amejiunga kwenye Multiplayer Grid katika Lobby [ {2} ] kwa kutumia 1 {3} Coin!"
],
[
"Player [ {1} ] sent a LIVE PvP Race invitation to player [ {2} ] with a stake of 1 {3} Coin!",
"Mchezaji [ {1} ] amemtumia mwaliko wa LIVE PvP Race mchezaji [ {2} ] kwa dau la 1 {3} Coin!"
],
[
"Player [ {1} ] launched a Chess board against [ {2} ] on Match Code: [ {3} ] with a stake of 1 {4} Coin!",
"Mchezaji [ {1} ] amezindua bodi ya Chess dhidi ya [ {2} ] kwenye Match Code: [ {3} ] kwa dau la 1 {4} Coin!"
],
[
"Player: ...",
"Mchezaji: ..."
],
[
"Player: @{1}",
"Mchezaji: @{1}"
],
[
"Match Started! 1 coin of",
"Mechi Imeanza! Sarafu 1 ya"
],
[
"This match no longer exists.",
"Mechi hii haipo tena."
],
[
"Message: {1}",
"Ujumbe: {1}"
],
[
"The system failed to register the lobby. Check your internet.",
"Mfumo umeshindwa kusajili lobby. Angalia intaneti."
],
[
"The security system has failed.",
"Mfumo wa usalama umeshindwa."
],
[
"Microphone access denied",
"Ufikiaji wa maikrofoni umekataliwa"
],
[
"Mode",
"Hali"
],
[
"Give someone this code so they can send you coins:",
"Mpe mtu msimbo huu ili akutumie coins:"
],
[
"Your code has been copied:",
"Msimbo wako umecopiwa:"
],
[
"User not found in the system.",
"Mtumiaji hajapatikana kwenye mfumo."
],
[
"User not found in the system. Make sure the DUSKCODE is correct.",
"Mtumiaji hajapatikana kwenye mfumo. Hakikisha DUSKCODE ni sahihi."
],
[
"That user was not found. Make sure the name is correct.",
"Mtumiaji huyo hapatikani. Hakikisha jina ni sahihi."
],
[
"Transaction Successful! [ {1} ] sent 🪙 {2} ({3}) to [ {4} ]. Ref: {5}",
"Muamala Umefanikiwa! [ {1} ] ametuma 🪙 {2} ({3}) kwenda kwa [ {4} ]. Ref: {5}"
],
[
"Transaction failed:",
"Muamala umefeli:"
],
[
"Match time is unknown",
"Muda wa mechi haujulikani"
],
[
"Network error! Failed to deduct coins.",
"Muingiliano wa mtandao umefeli! Imeshindikana kukata sarafu."
],
[
"Network error! Failed to find an opponent.",
"Muingiliano wa mtandao umefeli! Imeshindikana kutafuta opponent."
],
[
"Multiplayer Arena",
"Uwanja wa Wachezaji Wengi"
],
[
"Multiplayer Invite",
"Mwaliko wa Wachezaji Wengi"
],
[
"My Battles",
"Vita Vyangu"
],
[
"NO PENDING MATCH",
"HAKUNA MECHI INAYOSUBIRI"
],
[
"New Balance:\\n",
"Salio Jipya:\\n"
],
[
"I have already sent a request to the DUSKCORE panel.",
"Nimeshatuma request kwenye panel ya DUSKCORE."
],
[
"No battle events found in this perimeter.",
"Hakuna matukio ya vita yaliyopatikana katika eneo hili."
],
[
"No tournament selected",
"Hakuna shindano lililochaguliwa"
],
[
"No winner selected yet",
"Bado hakuna mshindi aliyechaguliwa"
],
[
"Buy, Play,",
"Nunua, Cheza,"
],
[
"Your request has been registered in the system! You are being taken to WhatsApp to complete the payment.",
"Ombi lako limesajiliwa kwenye mfumo! Unapelekwa WhatsApp kukamilisha malipo."
],
[
"Request failed:",
"Ombi limeshindwa:"
],
[
"Once this live stream concludes, it moves to the History sidebar. Like a WhatsApp Status, it will automatically expire after 24 hours.",
"Mara tu matangazo haya ya moja kwa moja yatakapomalizika, yatahamia kwenye upau wa pembeni wa Historia. Kama WhatsApp Status, yatajifuta yenyewe baada ya saa 24."
],
[
"Opponent",
"Mpinzani"
],
[
"Opponent Found",
"Mpinzani Amepatikana"
],
[
"Opponent Found 🔥",
"Mpinzani Amepatikana 🔥"
],
[
"Opponent connected — ready to race",
"Mpinzani ameunganishwa — tayari kwa mbio"
],
[
"Opponent:",
"Mpinzani:"
],
[
"Order on WhatsApp",
"Agiza kupitia WhatsApp"
],
[
"PUBG Mobile Clan War / Live Battle",
"PUBG Mobile Clan War / Battle Live"
],
[
"Load matches first.",
"Pakia mechi kwanza."
],
[
"Participants found: {1}",
"Washiriki waliopatikana: {1}"
],
[
"Password",
"Nenosiri"
],
[
"Password must be at least 6 characters long!",
"Nenosiri lazima liwe na angalau herufi 6!"
],
[
"Placement",
"Nafasi"
],
[
"Player",
"Mchezaji"
],
[
"Player 1",
"Mchezaji 1"
],
[
"Player 2",
"Mchezaji 2"
],
[
"Player ID:",
"Kitambulisho cha Mchezaji:"
],
[
"Players qualified: {1}\\n",
"Wachezaji waliofuzu: {1}\\n"
],
[
"Please fill all fields",
"Tafadhali jaza sehemu zote"
],
[
"Please login first!",
"Tafadhali ingia kwanza!"
],
[
"Points",
"Pointi"
],
[
"Points · Initial",
"Pointi · Awali"
],
[
"Pos",
"Nafasi"
],
[
"Print Schedule",
"Chapisha Ratiba"
],
[
"Processing Request...",
"Inachakata Ombi..."
],
[
"Processing Transaction...",
"Inachakata Muamala..."
],
[
"Processing Withdrawal...",
"Inachakata Utoaji Pesa..."
],
[
"Profile not found",
"Profile haipatikani"
],
[
"Proof of Result",
"Uthibitisho wa Matokeo"
],
[
"Pts",
"Pointi"
],
[
"Discounts up to 40% today!",
"Punguzo hadi 40% leo!"
],
[
"PvP Live Match",
"Mechi ya PvP Live"
],
[
"Quarterfinals",
"Robo Fainali"
],
[
"Quick Battle",
"Vita vya Haraka"
],
[
"Quick Match",
"Mechi ya Haraka"
],
[
"Quick Race",
"Mbio za Haraka"
],
[
"Quick Race — Pre-Race",
"Mbio za Haraka — Kabla ya Mbio"
],
[
"RECORDER",
"MREKODI"
],
[
"ROOM",
"CHUMBA"
],
[
"Rank",
"Cheo"
],
[
"Ranked",
"Yenye Viwango"
],
[
"Schedule complete! You are ready to play.",
"Ratiba imekamilika! Uko tayari kucheza."
],
[
"Rating",
"Ukadiriaji"
],
[
"Ready",
"Tayari"
],
[
"Ready Up",
"Jiandae"
],
[
"Ready ✓",
"Tayari ✓"
],
[
"Receive Coins",
"Pokea Sarafu"
],
[
"Recent Streams (Expires in 24h)",
"Matangazo ya Hivi Karibuni (Yanaisha baada ya saa 24)"
],
[
"Red",
"Nyekundu"
],
[
"Red Amount",
"Kiasi cha Nyekundu"
],
[
"Red Bracket",
"Ratiba ya Nyekundu"
],
[
"Red Coin (1 = 200 TSH)",
"Sarafu Nyekundu (1 = 200 TSH)"
],
[
"Red Coin (200 TSH)",
"Sarafu Nyekundu (200 TSH)"
],
[
"Red Coin 🔴",
"Sarafu Nyekundu 🔴"
],
[
"Red Coins",
"Sarafu Nyekundu"
],
[
"Red Finals",
"Fainali za Nyekundu"
],
[
"Red Quarters",
"Robo Fainali za Nyekundu"
],
[
"Red R1",
"Nyekundu R1"
],
[
"Red Semis",
"Nusu Fainali za Nyekundu"
],
[
"Removed from wishlist",
"Imeondolewa kwenye orodha ya matamanio"
],
[
"Reply to:",
"Jibu kwa:"
],
[
"Result screenshot preview",
"Muhtasari wa picha ya matokeo"
],
[
"Result submitted",
"Matokeo yametumwa"
],
[
"Room",
"Chumba"
],
[
"Room ID",
"Kitambulisho cha Chumba"
],
[
"Room:",
"Chumba:"
],
[
"Round 1",
"Raundi ya 1"
],
[
"{1} new rows found. Scanning...",
"Rows {1} mpya zimepatikana. Inachanganua..."
],
[
"{1} pending rows found.",
"Rows {1} zimepatikana zinazosubiri."
],
[
"Back to Quick Match",
"Rudi Quick Match"
],
[
"Come back later 🙏",
"Rudi baadaye 🙏"
],
[
"SEARCH OPPONENT",
"TAFUTA MPINZANI"
],
[
"SEND",
"TUMA"
],
[
"HOLD AND UPLOAD",
"SIMAMISHA NA UPLOAD"
],
[
"START",
"ANZA"
],
[
"START ({1}:{2})",
"ANZA ({1}:{2})"
],
[
"START MATCH",
"ANZA MECHI"
],
[
"STATUS",
"HALI"
],
[
"Low balance! You have: {1}, You want: {2}",
"Salio hafifu! Wako: {1}, Unataka: {2}"
],
[
"Insufficient balance!",
"Salio halitoshi!"
],
[
"Saved Successfully!",
"Imehifadhiwa Kikamilifu!"
],
[
"Saved locally, but DB update failed",
"Imehifadhiwa kwenye kifaa, lakini kusasisha DB kumeshindwa"
],
[
"Screenshot attached",
"Screenshot imeambatishwa"
],
[
"Screenshot preview",
"Muhtasari wa screenshot"
],
[
"Seal Verdict",
"Thibitisha Hukumu"
],
[
"Search Live streams, PvP, Leagues, Tournaments...",
"Tafuta matangazo ya Live, PvP, Ligi, Mashindano..."
],
[
"Search Opponent",
"Tafuta Mpinzani"
],
[
"Season of Eclipse 🌑",
"Msimu wa Kupatwa 🌑"
],
[
"Season of Frost ❄️",
"Msimu wa Barafu ❄️"
],
[
"Season of Genesis 🌑",
"Msimu wa Mwanzo 🌑"
],
[
"Season of Glory ✨",
"Msimu wa Utukufu ✨"
],
[
"Season of Iron ⛓️",
"Msimu wa Chuma ⛓️"
],
[
"Season of Legends 🏆",
"Msimu wa Mashujaa 🏆"
],
[
"Season of Neon 🎆",
"Msimu wa Neon 🎆"
],
[
"Season of Shadows 👥",
"Msimu wa Vivuli 👥"
],
[
"Season of Storms ⚡",
"Msimu wa Dhoruba ⚡"
],
[
"Season of Supremacy 👑",
"Msimu wa Ukuu 👑"
],
[
"Season of Titans 🏔️",
"Msimu wa Majitu 🏔️"
],
[
"Season of Velocity 🏎️",
"Msimu wa Kasi 🏎️"
],
[
"Select Battle Token Asset",
"Chagua Mali ya Tokeni ya Vita"
],
[
"Semifinals",
"Nusu Fainali"
],
[
"Send Coins",
"Tuma Sarafu"
],
[
"Send Invite",
"Tuma Mwaliko"
],
[
"Win.",
"Shinda."
],
[
"Sign Up",
"Jisajili"
],
[
"Sign Up Failed:",
"Kujisajili Kumeshindikana:"
],
[
"Simulate Zone Damage",
"Igiza Uharibifu wa Eneo"
],
[
"Single Knockout - Instant Knockout",
"Mtoano Mmoja - Mtoano wa Papo Hapo"
],
[
"Single Knockout - Knockout Stage",
"Mtoano Mmoja - Hatua ya Mtoano"
],
[
"Slot {1}",
"Nafasi {1}"
],
[
"Sprint",
"Mbio za Kasi"
],
[
"Squad Lobby",
"Lobi ya Kikosi"
],
[
"Squad TPP",
"Kikosi cha TPP"
],
[
"Start Game",
"Anza Mchezo"
],
[
"Start Live Record",
"Anza Kurekodi Live"
],
[
"Start Match",
"Anza Mechi"
],
[
"Status: {1}",
"Hali: {1}"
],
[
"Step into the arena with eFootball...",
"Ingia uwanjani na eFootball..."
],
[
"Stop",
"Simama"
],
[
"Stream Type:",
"Aina ya Stream:"
],
[
"The streamer will appear here once they GO LIVE",
"Streamer atakapoanza GO LIVE utaonekana hapa"
],
[
"Wait a moment ⏳",
"Subiri kidogo ⏳"
],
[
"Submit Result",
"Tuma Matokeo"
],
[
"Submit Victory Screenshot",
"Submit Screenshot ya Ushindi"
],
[
"Super Amount",
"Kiasi cha Super"
],
[
"Super Coin (1 = 1000 TSH)",
"Sarafu ya Super (1 = 1000 TSH)"
],
[
"Super Coin (1000 TSH)",
"Sarafu ya Super (1000 TSH)"
],
[
"Super Coin 🟣",
"Sarafu ya Super 🟣"
],
[
"Super Coins",
"Sarafu za Super"
],
[
"Support & Contact",
"Msaada na Mawasiliano"
],
[
"Survival is everything in PUBG Mobile...",
"Kuishi ndiyo kila kitu katika PUBG Mobile..."
],
[
"TO LOBBY",
"KWENDA LOBI"
],
[
"TRANSFER REQUEST",
"OMBI LA KUHAMISHA"
],
[
"Match information is not available yet. Try again later.",
"Taarifa za match hazijapatikana bado. Jaribu tena baadaye."
],
[
"Match information is not available yet. Wait a moment, then try again.",
"Taarifa za match hazijapatikana bado. Subiri kidogo kisha jaribu tena."
],
[
"Please enter P_Name first!",
"Tafadhali andika P_Name kwanza!"
],
[
"Please select a result image first.",
"Tafadhali chagua picha ya matokeo kwanza."
],
[
"Please select a screenshot first!",
"Tafadhali chagua picha ya screenshot kwanza!"
],
[
"Please log in to your account first (Login)!",
"Tafadhali ingia kwenye akaunti yako kwanza (Login)!"
],
[
"Please enter the Host Code!",
"Tafadhali jaza Host Code!"
],
[
"Please enter the team name and room code before submitting!",
"Tafadhali jaza jina la timu na room code kabla ya kutuma!"
],
[
"Please enter the names of all three guests (teammate and two opponents)!",
"Tafadhali jaza majina ya wageni wote watatu (team mate na wapinzani wawili)!"
],
[
"Please log in first to see your balance!",
"Tafadhali login kwanza ili uweze kuona salio lako!"
],
[
"Please log in first to use this section!",
"Tafadhali login kwanza ili uweze kutumia sehemu hii!"
],
[
"Please log in first before playing.",
"Tafadhali login kwanza kabla ya kucheza."
],
[
"Please log in first!",
"Tafadhali login kwanza!"
],
[
"Please log in first.",
"Tafadhali login kwanza."
],
[
"Please go and log in first to play matches!",
"Tafadhali nenda kalogin kwanza ili kucheza mechi!"
],
[
"Please go and log in first to access the Asphalt 9 platform!",
"Tafadhali nenda kalogin kwanza ili kufikia jukwaa la Asphalt 9!"
],
[
"Please go and log in first to access the Chess platform!",
"Tafadhali nenda kalogin kwanza ili kufikia jukwaa la Chess!"
],
[
"Please go and log in first to access the E-Football platform!",
"Tafadhali nenda kalogin kwanza ili kufikia jukwaa la E-Football!"
],
[
"Please go and log in first to access the PUBG Mobile platform!",
"Tafadhali nenda kalogin kwanza ili kufikia jukwaa la PUBG Mobile!"
],
[
"Please go and log in first to access the Recording System!",
"Tafadhali nenda kalogin kwanza ili kupata ufikiaji wa Mfumo wa Kurekodi!"
],
[
"Please go and log in first to access Quick Match!",
"Tafadhali nenda kalogin kwanza ili kupata ufikiaji wa Quick Match!"
],
[
"Please go and log in first!",
"Tafadhali nenda kalogin kwanza!"
],
[
"Please enter the DUSKCODE of the person you are sending to!",
"Tafadhali weka DUSKCODE ya mtu unayemtumia!"
],
[
"Please enter your DUSKCODE!",
"Tafadhali weka DUSKCODE yako!"
],
[
"Please enter the eFootball Room Code first!",
"Tafadhali weka Efootball Room Code kwanza!"
],
[
"Please enter your Team name first!",
"Tafadhali weka jina la Team yako kwanza!"
],
[
"Please enter the name of the team you play with before uploading!",
"Tafadhali weka jina la timu unayocheza nayo kabla ya ku-upload!"
],
[
"Please enter the number of coins (at least 1 coin).",
"Tafadhali weka kiasi cha coins (angalau coin 1)."
],
[
"Search games, hardware, accessories...",
"Tafuta games, hardware, accessories..."
],
[
"Tap a crown to crown the victor, then attach proof.",
"Gusa taji kumtawaza mshindi, kisha ambatisha ushahidi."
],
[
"Tap to upload a screenshot of the final board",
"Gusa kupakia picha ya skrini ya ubao wa mwisho"
],
[
"Tap to upload match screenshot",
"Gusa kupakia picha ya skrini ya mechi"
],
[
"Problem starting the brackets:",
"Tatizo kuanzisha brackets:"
],
[
"Ready to start...",
"Tayari kuanza..."
],
[
"Team Name (e.g. Manchester)",
"Team Name (mfano: Manchester)"
],
[
"Telegram Community",
"Jamii ya Telegram"
],
[
"The board has recorded its outcome. Returning to dashboard…",
"Ubao umerekodi matokeo yake. Inarudi kwenye dashibodi…"
],
[
"TikTok Channel",
"Chaneli ya TikTok"
],
[
"Time Left:",
"Muda Uliobaki:"
],
[
"The team you play with (e.g. Chelsea B)",
"Timu unayocheza nayo (mfano: Chelsea B)"
],
[
"To:",
"Kwa:"
],
[
"Total Deposit:",
"Jumla ya Kuweka Pesa:"
],
[
"Total Matches",
"Jumla ya Mechi"
],
[
"Total Players",
"Jumla ya Wachezaji"
],
[
"Total Waves",
"Jumla ya Mawimbi"
],
[
"Total: 0 TSH",
"Jumla: 0 TSH"
],
[
"Tournament #",
"Mashindano #"
],
[
"Tournament Board - DUSKCORE",
"Ubao wa Mashindano - DUSKCORE"
],
[
"Tournament ID not found. Please choose a tournament from the tournaments page",
"Tournament ID haipo. Tafadhali chagua tournament kutoka kwa tournaments page"
],
[
"Tournament Schedule (Round Robin)",
"Ratiba ya Mashindano (Round Robin)"
],
[
"Tournament accessible: {1}",
"Mashindano yanapatikana: {1}"
],
[
"The tournament is not full yet ({1}/{2} have joined).",
"Tournament haijajaa ({1}/{2} wameingia)."
],
[
"The tournament is full!",
"Tournament imejaa!"
],
[
"Tournament not found!",
"Mashindano hayajapatikana!"
],
[
"Tournaments",
"Mashindano"
],
[
"Trophies",
"Vikombe"
],
[
"Type a message... or send a voice note 🎙️",
"Andika ujumbe... au tuma ujumbe wa sauti 🎙️"
],
[
"UNKNOWN LOBBY",
"LOBI ISIYOJULIKANA"
],
[
"UPLOAD RESULTS",
"PAKIA MATOKEO"
],
[
"USER A",
"MTUMIAJI A"
],
[
"USER B",
"MTUMIAJI B"
],
[
"Scanning of {1} rows is complete.",
"Uchanganuzi wa rows {1} umekamilika."
],
[
"Transfer failed:",
"Uhamisho umefeli:"
],
[
"Admin Message",
"Ujumbe wa Admin"
],
[
"You have logged out or your session has expired. Please log in again.",
"Umesha-logout au kikao kimeisha. Tafadhali login tena."
],
[
"Are you sure you want to leave this squad?",
"Una uhakika unataka kuondoka squad hii?"
],
[
"Unknown",
"Haijulikani"
],
[
"Unknown Battle Arena",
"Uwanja wa Vita Usiojulikana"
],
[
"Unknown tournament format: {1}",
"Muundo wa mashindano haujulikani: {1}"
],
[
"Upload Failed:",
"Kupakia Kumeshindikana:"
],
[
"Upload error",
"Hitilafu ya kupakia"
],
[
"Upload failed:",
"Kupakia kumeshindikana:"
],
[
"Uploading to Supabase...",
"Inapakia kwenda Supabase..."
],
[
"Free shipping on purchases over",
"Usafirishaji wa bure kwa manunuzi zaidi ya"
],
[
"Use Med Kit",
"Tumia Med Kit"
],
[
"User",
"Mtumiaji"
],
[
"User A profile picture",
"Picha ya wasifu ya Mtumiaji A"
],
[
"User B profile picture",
"Picha ya wasifu ya Mtumiaji B"
],
[
"User not found!",
"User hajapatikana!"
],
[
"User:",
"Mtumiaji:"
],
[
"Username",
"Jina la mtumiaji"
],
[
"Username A",
"Jina la mtumiaji A"
],
[
"Username B",
"Jina la mtumiaji B"
],
[
"You will keep checking for new rows every {1} seconds, without needing to press anything. Leave this page open.",
"Utaendelea kukagua rows mpya kila sekunde {1}, bila kuhitaji kubonyeza chochote. Acha ukurasa huu wazi."
],
[
"You will receive: 0 TSH",
"Utapokea: 0 TSH"
],
[
"Verdict Sealed",
"Hukumu Imetiwa Muhuri"
],
[
"Verdict recorded.",
"Hukumu imerekodiwa."
],
[
"Verdict sealed on Room [ {1} ]: [ {2} ] claims victory over [ {3} ]!",
"Hukumu imetiwa muhuri kwenye Chumba [ {1} ]: [ {2} ] anadai ushindi dhidi ya [ {3} ]!"
],
[
"Verifying & Sending...",
"Inathibitisha na Kutuma..."
],
[
"View Game",
"Tazama Mchezo"
],
[
"Voice Message",
"Ujumbe wa Sauti"
],
[
"Voice upload error",
"Hitilafu ya kupakia sauti"
],
[
"WAITING FOR COUNTDOWN",
"INASUBIRI HESABU KUSHUKA"
],
[
"WAITING FOR GUESTS...",
"INASUBIRI WAGENI..."
],
[
"WAITING FOR PLAYERS",
"INASUBIRI WACHEZAJI"
],
[
"WAVE {1} | VS {2}",
"WIMBI {1} | DHIDI YA {2}"
],
[
"WELCOME TO DUSKCORE - ASPHALT 9 🏎️",
"KARIBU DUSKCORE - ASPHALT 9 🏎️"
],
[
"WELCOME TO DUSKCORE - CHESS ♟️",
"KARIBU DUSKCORE - CHESS ♟️"
],
[
"WELCOME TO DUSKCORE - EFOOTBALL ⚽",
"KARIBU DUSKCORE - EFOOTBALL ⚽"
],
[
"WELCOME TO DUSKCORE - PUBG MOBILE 🔫",
"KARIBU DUSKCORE - PUBG MOBILE 🔫"
],
[
"WITHDRAWAL REQUEST",
"OMBI LA KUTOA PESA"
],
[
"All players are ready...",
"Wachezaji wote wako tayari..."
],
[
"Waiting",
"Inasubiri"
],
[
"Waiting for all players to ready up...",
"Inasubiri wachezaji wote wawe tayari..."
],
[
"Waiting for more players to join…",
"Inasubiri wachezaji zaidi wajiunge…"
],
[
"Waiting for opponent to join room",
"Inasubiri mpinzani ajiunge na chumba"
],
[
"Waiting…",
"Inasubiri…"
],
[
"Wallet",
"Pochi"
],
[
"Customers",
"Wateja"
],
[
"Wave {1}",
"Wimbi {1}"
],
[
"Wave {1} against",
"Wave {1} dhidi ya"
],
[
"Wave {1} is active against",
"Wave {1} ni active dhidi ya"
],
[
"Enter your DUSKCODE",
"Weka DUSKCODE yako"
],
[
"Enter DUSKCODE!",
"Weka DUSKCODE!"
],
[
"Enter your Friend's Name!",
"Weka Jina la Rafiki yako!"
],
[
"Enter the Lobby/Room Code!",
"Weka Lobby/Room Code!"
],
[
"Enter Player Name (In-Game)",
"Weka Player Name (In-Game)"
],
[
"Enter the Room Code first!",
"Weka Room Code kwanza!"
],
[
"Enter the Crew Race Room Code:",
"Weka Room Code ya Crew Race:"
],
[
"Enter the game's Room Code (you will share it with",
"Weka Room Code ya mchezo (utaishare na"
],
[
"Enter at least 2 player names (comma separated).",
"Weka angalau majina 2 ya wachezaji (comma separated)."
],
[
"Enter your team name...",
"Weka jina la timu yako..."
],
[
"Enter a valid amount starting from 1 coin!",
"Weka kiasi halali cha kuanzia coin 1!"
],
[
"Enter a valid amount!",
"Weka kiasi halali!"
],
[
"Enter room code...",
"Weka room code..."
],
[
"Enter the first opponent's username",
"Weka username ya opponent wa kwanza"
],
[
"Enter the second opponent's username",
"Weka username ya opponent wa pili"
],
[
"Enter your teammate's username",
"Weka username ya team mate wako"
],
[
"WhatsApp Support",
"Msaada wa WhatsApp"
],
[
"Winner",
"Mshindi"
],
[
"Withdraw Coins",
"Toa Sarafu"
],
[
"You",
"Wewe"
],
[
"You left the squad ❌",
"Umeondoka kwenye kikosi ❌"
],
[
"You survived until the end",
"Umeokoka hadi mwisho"
],
[
"Your DUSKCODE / Username:",
"DUSKCODE / Jina la mtumiaji lako:"
],
[
"Your Match",
"Mechi Yako"
],
[
"Your Squad (2/4)",
"Kikosi Chako (2/4)"
],
[
"Your Status",
"Hali Yako"
],
[
"COMPLETED",
"ZIMEKAMILIKA"
],
[
"FAILED",
"ZIMESHINDIKANA"
],
[
"PENDING",
"ZINASUBIRI"
],
[
"Zone Closing",
"Eneo Linafunga"
],
[
"\\n📋 SUMMARY:",
"\\n📋 MUHTASARI:"
],
[
"\\n🧪 RUNNING DIAGNOSTICS...\\n",
"\\n🧪 INAENDESHA UCHUNGUZI...\\n"
],
[
"added to cart",
"imeongezwa kwenye kikapu"
],
[
"is requesting to deposit",
"anaomba kudeposit"
],
[
"is requesting to withdraw",
"anaomba kutoa"
],
[
"is requesting to transfer",
"anaomba kutransfer"
],
[
"connected to {1}, {2}",
"imeunganishwa na {1}, {2}"
],
[
"double knockout",
"mtoano maradufu"
],
[
"eliminated",
"ameondolewa"
],
[
"starts after",
"huanza baada ya"
],
[
"saved live to Supabase cloud 🔥",
"imekatwa live kwenye Supabase cloud 🔥"
],
[
"is dealing damage — move to safe zone!",
"inaleta uharibifu — hamia eneo salama!"
],
[
"not enough boost to use med kit",
"boost haitoshi kutumia med kit"
],
[
"player: ...",
"mchezaji: ..."
],
[
"player: @{1}",
"mchezaji: @{1}"
],
[
"road 16",
"Raundi ya 16"
],
[
"road 32",
"Raundi ya 32"
],
[
"single knockout",
"mtoano mmoja"
],
[
"starts in: {1}h {2}m. wait...",
"inaanza baada ya: saa {1} dakika {2}. subiri..."
],
[
"used a Med Kit and recovered health",
"ametumia Med Kit na kupata afya"
],
[
"was knocked by the blue zone",
"alipigwa na eneo la bluu"
],
[
"were eliminated by the blue zone",
"waliondolewa na eneo la bluu"
],
[
"| 100% secure payments | 24/7 service",
"| Malipo salama 100% | Huduma 24/7"
],
[
"| Matches:",
"| Mechi:"
],
[
"| Score:",
"| Alama:"
],
[
"| Updated:",
"| Imesasishwa:"
],
[
"| 🔵 Blue:",
"| 🔵 Bluu:"
],
[
"{1} Games",
"Michezo {1}"
],
[
"{1} Pts",
"Pointi {1}"
],
[
"{1} crowned victor",
"{1} ametawazwa mshindi"
],
[
"{1} hours left",
"Saa {1} zimebaki"
],
[
"{1} items",
"Bidhaa {1}"
],
[
"{1} min left",
"Dakika {1} zimebaki"
],
[
"{1} pts",
"pointi {1}"
],
[
"{1} takes the board. Returning to dashboard…",
"{1} anachukua ubao. Inarudi kwenye dashibodi…"
],
[
"{1} — {2}{3} Players Connected",
"{1} — {2}{3} Wachezaji Wameunganishwa"
],
[
"· Gaming Marketplace Tanzania · Questions? 📞 +255 67 346 6647",
"· Gaming Marketplace Tanzania · Maswali? 📞 +255 67 346 6647"
],
[
"— Stake: 1 {1} Coin",
"— Dau: Sarafu 1 ya {1}"
],
[
"• Battle or War Live",
"• Vita au Vita Kuu Live"
],
[
"• League Match (Season 4)",
"• Mechi ya Ligi (Msimu wa 4)"
],
[
"• Quick Match / Battle or Race",
"• Mechi ya Haraka / Vita au Mbio"
],
[
"• Special Tournament (Name:",
"• Mashindano Maalum (Jina:"
],
[
"• Streamed Live",
"• Imeonyeshwa Live"
],
[
"• Tournament (Name:",
"• Mashindano (Jina:"
],
[
"← BACK",
"← RUDI"
],
[
"⌛ Not enough players joined (needed 4-8, got {1}). Lobby expired — try again.",
"⌛ Wachezaji hawakutosha (wanahitajika 4-8, waliojiunga {1}). Lobi imeisha muda — jaribu tena."
],
[
"⏱️ START MATCH ({1}s)",
"⏱️ ANZA MECHI ({1}s)"
],
[
"⏳ Hasn't submitted yet...",
"⏳ Bado hajatuma..."
],
[
"⏳ Scanning...",
"⏳ Inachanganua..."
],
[
"⏳ Loading...",
"⏳ Inaload..."
],
[
"⏳ Loading stream...",
"⏳ Inapakia stream..."
],
[
"⏳ Waiting for the crew to start accepting...",
"⏳ Inasubiri crew ianze kukubali..."
],
[
"⏳ Waiting for {1} to accept the invitation...",
"⏳ Inasubiri {1} akubali mwaliko..."
],
[
"⏳ Waiting for {1}...",
"⏳ Inayangoja {1}..."
],
[
"⏳ STARTING...",
"⏳ KUANZA..."
],
[
"⏳ STARTING KNOCKOUT...",
"⏳ KUANZISHA KNOCKOUT..."
],
[
"⏳ About to start... waiting for {1}...",
"⏳ Karibu kuanza... inayangoja {1}..."
],
[
"⏳ LOADING...",
"⏳ INAPAKIA..."
],
[
"⏳ Match starts in {1}m {2}s...",
"⏳ Match itaanza in {1}m {2}s..."
],
[
"⏳ REFRESHING...",
"⏳ INASASISHA..."
],
[
"⏳ STARTS IN {1}",
"⏳ INAANZA NDANI YA {1}"
],
[
"⏳ STARTS IN {1}m {2}s",
"⏳ INAANZA NDANI YA {1}m {2}s"
],
[
"⏳ Searching for 4-8 players ({1} coin)... 30s window open.",
"⏳ Inatafuta wachezaji 4-8 (sarafu {1})... dirisha la sekunde 30 liko wazi."
],
[
"⏳ UPCOMING MATCHES",
"⏳ MECHI ZINAZOKUJA"
],
[
"⏳ UPCOMING TOURNAMENTS",
"⏳ MASHINDANO YANAYOKUJA"
],
[
"⏳ WAITING FOR MATCH...",
"⏳ INASUBIRI MECHI..."
],
[
"⏳ WAITING FOR WAVE...",
"⏳ INASUBIRI WAVE..."
],
[
"⏳ WAITING TO START",
"⏳ INASUBIRI KUANZA"
],
[
"⏳ Waiting for an opponent ({1} coin, Room {2})...",
"⏳ Inasubiri mpinzani (sarafu {1}, Room {2})..."
],
[
"⏳ Waiting...",
"⏳ Inasubiri..."
],
[
"⏳ Wave {1} vs {2} starts in {3}...",
"⏳ Wave {1} vs {2} itaanza in {3}..."
],
[
"▶️ ENTER TOURNAMENT",
"▶️ INGIA KWENYE MASHINDANO"
],
[
"▶️ WIN THE MATCH",
"▶️ SHINDA MATCH"
],
[
"◀ Back to Dashboard",
"◀ Rudi kwenye Dashibodi"
],
[
"◀ Swipe Left or Right to See All Match Steps ▶",
"◀ Swipe Kushoto au Kulia Kuona Hatua Zote za Mechi ▶"
],
[
"● LIVE RECORDING",
"● REKODI YA LIVE"
],
[
"● Recording Matrix is Active...",
"● Recording Matrix inafanya kazi..."
],
[
"♟️ CHESS MATCH",
"♟️ MECHI YA CHESS"
],
[
"♟️ CHESS UPDATE",
"♟️ TAARIFA ZA CHESS"
],
[
"♟️ CHESS.COM STRATEGY",
"♟️ MKAKATI WA CHESS.COM"
],
[
"♟️ ENTER TOURNAMENT",
"♟️ INGIA KWENYE MASHINDANO"
],
[
"♟️ QUICK CHESS MATCH",
"♟️ MECHI YA HARAKA YA CHESS"
],
[
"⚔️ Challenge Accepted! Room",
"⚔️ Pambano Limekubaliwa! Room"
],
[
"⚔️ DUSKCORE QUICK MATCH",
"⚔️ MECHI YA HARAKA YA DUSKCORE"
],
[
"⚔️ P2P CHALLENGE",
"⚔️ PAMBANO LA P2P"
],
[
"⚔️ PVP MATCH",
"⚔️ MECHI YA PVP"
],
[
"⚠️ Select a photo first",
"⚠️ Chagua picha kwanza"
],
[
"⚠️ DuskCode not found",
"⚠️ DuskCode haijapatikana"
],
[
"⚠️ Error: {1}",
"⚠️ Hitilafu: {1}"
],
[
"⚠️ Knockout stage has already started!",
"⚠️ Knockout stage tayari imeanza!"
],
[
"⚠️ There is a points tie! Playoff matches are starting...",
"⚠️ Kuna ufanano wa points! Playoff matches inaanzwa..."
],
[
"⚠️ Results could not be verified automatically. They will be reviewed by an admin.",
"⚠️ Matokeo hayakuweza kuthibitishwa kiotomatiki. Yatakaguliwa na admin."
],
[
"⚠️ Recipient not found! Make sure you typed their DUSKCODE/Username exactly right.",
"⚠️ Mpokeaji hajapatikana! Hakikisha umeandika DUSKCODE/Username yake kwa usahihi kabisa."
],
[
"⚠️ The time for Wave {1} has not been set by admin yet.",
"⚠️ Muda wa Wave {1} bado haujawekwa na admin."
],
[
"⚠️ Permission denied or the browser does not support this feature.",
"⚠️ Ruhusa imekataliwa au kivinjari hakisuport mfumo huu."
],
[
"⚠️ Problem finding this match in the database. Contact admin.",
"⚠️ Tatizo kupata match hii kwenye database. Wasiliana na admin."
],
[
"⚠️ Tournament ID not found in database",
"⚠️ Tournament ID haipatikani kwenye database"
],
[
"⚠️ {1} was late!",
"⚠️ {1} akachelewa!"
],
[
"⚠️ {1} was late! Winner gets 3 points.",
"⚠️ {1} akachelewa! Winner gets 3 points."
],
[
"⚠️ {1} was late! {2} gets 3 points, {3} gets 0 points.",
"⚠️ {1} akachelewa! {2} kupata 3 pointi, {3} 0 pointi."
],
[
"⚡ DUSKCORE COMMUNITY ⚡",
"⚡ JAMII YA DUSKCORE ⚡"
],
[
"⚡ Creating video file...",
"⚡ Inatengeneza faili la video..."
],
[
"⚽ EFOOTBALL ARENA",
"⚽ UWANJA WA EFOOTBALL"
],
[
"⚽ EFOOTBALL UPDATE",
"⚽ TAARIFA ZA EFOOTBALL"
],
[
"⛔ WINDOW CLOSED",
"⛔ DIRISHA LIMEFUNGWA"
],
[
"✅ Data found in chess_participants: {1} records",
"✅ Data imepatikana kwenye chess_participants: rekodi {1}"
],
[
"✅ DuskCode copied:",
"✅ DuskCode imenakiliwa:"
],
[
"✅ Finished!",
"✅ Imekamilika!"
],
[
"✅ Found {1} participants:",
"✅ Washiriki {1} wamepatikana:"
],
[
"✅ You have no pending match right now.",
"✅ Huna match inayosubiri kwa sasa."
],
[
"✅ Copied!",
"✅ Imecopy!"
],
[
"✅ JOINED",
"✅ UMEJIUNGA"
],
[
"✅ KNOCKOUT HAS STARTED!",
"✅ KNOCKOUT IMEANZA!"
],
[
"✅ Knockout stage finished!",
"✅ Hatua ya Knockout imekamilika!"
],
[
"✅ ALL ANNOUNCEMENTS HAVE ENDED",
"✅ MATANGAZO YOTE YAMEISHIA"
],
[
"✅ Match paused! 🎮",
"✅ Match imesimama! 🎮"
],
[
"✅ Game is starting...",
"✅ Mchezo unaanza..."
],
[
"✅ Photo saved!",
"✅ Picha imehifadhiwa!"
],
[
"✅ Result:",
"✅ Matokeo:"
],
[
"✅ Round Robin is complete!",
"✅ Round Robin imekamilika!"
],
[
"✅ SUCCESS!\\n\\n",
"✅ IMEFANIKIWA!\\n\\n"
],
[
"✅ You can now upload the victory screenshot",
"✅ Sasa unaweza ku-upload screenshot ya ushindi"
],
[
"✅ Screenshot received. Waiting for the opponent's screenshot...",
"✅ Screenshot imepokelewa. Inasubiri screenshot ya opponent..."
],
[
"✅ Screenshot sent! Analyzing results...",
"✅ Screenshot imetumwa! Inachanganua matokeo..."
],
[
"✅ Screenshot sent. (Winner analysis will be done soon)",
"✅ Screenshot imetumwa. (Uchanganuzi wa mshindi utafanyika hivi karibuni)"
],
[
"✅ Stream is ongoing",
"✅ Stream inaendelea"
],
[
"✅ Information saved",
"✅ Taarifa zimehifadhiwa"
],
[
"✅ Tournament found: {1}",
"✅ Mashindano yamepatikana: {1}"
],
[
"✅ JOINED | VS {1}",
"✅ UMEJOIN | VS {1}"
],
[
"✅ Registered successfully!",
"✅ Umefaulu kusajiliwa!"
],
[
"✅ Success!",
"✅ Umefaulu!"
],
[
"✅ Success! Team:",
"✅ Umefaulu! Team:"
],
[
"✅ You joined the game! Welcome {1}...",
"✅ Umejoin mchezo! Karibu {1}..."
],
[
"✅ Everyone has pressed!",
"✅ Wote wabonyeza!"
],
[
"✅ Everyone has pressed! Games will start...",
"✅ Wote wabonyeza! Michezo itaanza..."
],
[
"✓ Added!",
"✓ Imeongezwa!"
],
[
"✓ Saved Permanently",
"✓ Imehifadhiwa Daima"
],
[
"✓ Video saved to Cloud for verification!",
"✓ Video imehifadhiwa Cloud kwa uhakiki!"
],
[
"❌ ERROR:",
"❌ HITILAFU:"
],
[
"❌ ERROR: Tournament ID missing from URL!",
"❌ HITILAFU: Tournament ID haipo kwenye URL!"
],
[
"❌ Error:",
"❌ Hitilafu:"
],
[
"❌ FULL",
"❌ IMEJAA"
],
[
"❌ Failed to DOWNLOAD IMAGE (screenshot_url). Reason: {1}. Check whether the URL exists/is publicly accessible.",
"❌ Imefeli KUPAKUA PICHA (screenshot_url). Sababu: {1}. Kagua kama URL ipo/inapatikana kwa umma."
],
[
"❌ Failed to COMMUNICATE WITH GEMINI API. Reason: {1}. If it is \"Failed to fetch\", check the API key or network.",
"❌ Imefeli KUWASILIANA NA GEMINI API. Sababu: {1}. Kama ni \"Failed to fetch\", kagua API key au network."
],
[
"❌ Upload failed. Try again.",
"❌ Imeshindikana ku-upload. Jaribu tena."
],
[
"❌ Failed to copy",
"❌ Imeshindwa kunakili"
],
[
"❌ Failed to load photo",
"❌ Imeshindwa kupakia picha"
],
[
"❌ Failed to get profile",
"❌ Imeshindwa kupata profile"
],
[
"❌ Time has expired",
"❌ Muda umekwisha"
],
[
"❌ The joining time for this game has expired.",
"❌ Muda wa kujoin umekwisha kwa mchezo huu."
],
[
"❌ No match found",
"❌ Hakuna mechi iliyopatikana"
],
[
"❌ Round Robin is not complete yet!",
"❌ Round Robin haijamkamilika bado!"
],
[
"❌ This row has no team_name — it cannot be matched. Skipped.",
"❌ Row hii haina team_name — haiwezi kulinganishwa. Imerukwa."
],
[
"❌ Insufficient balance!",
"❌ Salio halitoshi!"
],
[
"❌ Supabase error: {1}",
"❌ Hitilafu ya Supabase: {1}"
],
[
"❌ Please log in first",
"❌ Tafadhali ingia kwanza"
],
[
"❌ Problem starting Knockout:",
"❌ Tatizo kuanza Knockout:"
],
[
"❌ Problem starting the game",
"❌ Tatizo kuanza mchezo"
],
[
"❌ Problem starting the game:",
"❌ Tatizo kuanza mchezo:"
],
[
"❌ Problem starting playoff: {1}",
"❌ Tatizo kuanzisha playoff: {1}"
],
[
"❌ Problem:",
"❌ Tatizo:"
],
[
"❌ Time closed!",
"❌ Muda umefungwa!"
],
[
"❌ Time closed! Next match coming...",
"❌ Muda umefungwa! Mechi inayofuata inakuja..."
],
[
"❌ Timetable error",
"❌ Hitilafu ya ratiba"
],
[
"❌ Tournament ID is missing",
"❌ Tournament ID haipo"
],
[
"❌ Tournament ID is missing! Leave Code A (dashboard).",
"❌ Tournament ID haipo! Toka Code A (dashboard)."
],
[
"❌ Tournament query error:",
"❌ Hitilafu ya hoja ya mashindano:"
],
[
"❌ This message is not allowed in the community!",
"❌ Ujumbe huu hauuruhusiwi kwenye community!"
],
[
"❌ You lost the match.",
"❌ Umepoteza mechi."
],
[
"❌ Unexpected error: {1}",
"❌ Hitilafu isiyotarajiwa: {1}"
],
[
"❌ Upload failed! The file is being downloaded to your device as a backup.",
"❌ Upload imefeli! Faili linapakuliwa kwenye kifaa chako kama backup."
],
[
"❌ asphalt_participants error:",
"❌ Hitilafu ya asphalt_participants:"
],
[
"❌ chess_participants also failed: {1}",
"❌ chess_participants pia imeshindwa: {1}"
],
[
"❤️ Added to wishlist",
"❤️ Imeongezwa kwenye orodha ya matamanio"
],
[
"⬅ Back to Dashboard",
"⬅ Rudi kwenye Dashibodi"
],
[
"⬅ LOBBY",
"⬅ LOBI"
],
[
"⬅️ Back to Tournaments",
"⬅️ Rudi kwenye Mashindano"
],
[
"⬆️ Deposit",
"⬆️ Weka Pesa"
],
[
"⬇️ Withdrawal",
"⬇️ Toa Pesa"
],
[
"🌐 Community",
"🌐 Jamii"
],
[
"🌐 General",
"🌐 Jumla"
],
[
"🎉 Game Started! 1 {1} coin used ♟️",
"🎉 Mchezo Umeanza! Sarafu 1 ya {1} imetumika ♟️"
],
[
"🎉 Success! The broadcast for [ {1} ] has been saved.",
"🎉 Imefanikiwa! Broadcast ya [ {1} ] imehifadhiwa."
],
[
"🎉 Confirmed! You are joining the race right now.",
"🎉 Imethibitishwa! Unajiunga kwenye mbio sasa hivi."
],
[
"🎉 Knockout stage has started! The big one is coming...",
"🎉 Knockout stage imeanza! Kubwa zaidi inakuja..."
],
[
"🎉 Your request has been sent to Admin! Wait for confirmation...",
"🎉 Ombi lako limejificha kwa Admin! Subiri confirmation..."
],
[
"🎉 You have successfully sent {1} coins ({2}) to {3}.\\nRef: {4}",
"🎉 Umefanikiwa kutuma coins {1} ({2}) kwenda kwa {3}.\\nRef: {4}"
],
[
"🎉 You have finished all your announcements!",
"🎉 Umemalizana na matangazo yako yote!"
],
[
"🎤 Voice Note",
"🎤 Ujumbe wa Sauti"
],
[
"🎥 DUSKCORE LIVE RECORDER",
"🎥 KINASAJI LIVE CHA DUSKCORE"
],
[
"🎥 STREAM ARCHIVE",
"🎥 KUMBUKUMBU ZA STREAM"
],
[
"🎮 INTER TOURNAMENT",
"🎮 MASHINDANO YA INTER"
],
[
"🎮 PUBG UPDATE",
"🎮 TAARIFA ZA PUBG"
],
[
"🎮 QUICK MATCH",
"🎮 MECHI YA HARAKA"
],
[
"🏁 QUICK RACE",
"🏁 MBIO ZA HARAKA"
],
[
"🏁 Race",
"🏁 Mbio"
],
[
"🏁 You successfully entered the Grid! The race is starting...",
"🏁 Umefanikiwa kuingia kwenye Grid! Mbio zinaanza..."
],
[
"🏆 ASPHALT 9 TOURNAMENTS",
"🏆 MASHINDANO YA ASPHALT 9"
],
[
"🏆 Start Knockout Stage?\\n\\n",
"🏆 Anza Knockout Stage?\\n\\n"
],
[
"🏆 Billboard",
"🏆 Ubao wa Matangazo"
],
[
"🏆 CHESS.COM TOURNAMENTS",
"🏆 MASHINDANO YA CHESS.COM"
],
[
"🏆 EFOOTBALL TOURNAMENTS",
"🏆 MASHINDANO YA EFOOTBALL"
],
[
"🏆 GLOBAL MATRIX BILLBOARDS",
"🏆 MIBAO YA MATANGAZO YA GLOBAL MATRIX"
],
[
"🏆 GRAND FINAL 🏆",
"🏆 FAINALI KUU 🏆"
],
[
"🏆 All lines are complete! Top {1} players are getting ready for Knockout...",
"🏆 Laini zote zimekamilika! Top {1} players wanatayari kwa Knockout..."
],
[
"🏆 PUBG MOBILE TOURNAMENTS",
"🏆 MASHINDANO YA PUBG MOBILE"
],
[
"🏆 START KNOCKOUT STAGE",
"🏆 ANZA HATUA YA KNOCKOUT"
],
[
"🏆 Trophies & Medals",
"🏆 Vikombe na Medali"
],
[
"🏆 You won the match!",
"🏆 Umeshinda mechi!"
],
[
"🏆 Winners Bracket (Upper)",
"🏆 Ratiba ya Washindi (Juu)"
],
[
"🏠 Dashboard",
"🏠 Dashibodi"
],
[
"👤 Profile",
"👤 Wasifu"
],
[
"👥 Crew Race with",
"👥 Mbio za Kikundi na"
],
[
"👥 Invitation sent to: {1}",
"👥 Mwaliko umetumwa kwa: {1}"
],
[
"👥 Participants:",
"👥 Washiriki:"
],
[
"💔 Losers Bracket (Lower)",
"💔 Ratiba ya Walioshindwa (Chini)"
],
[
"💰 DEPOSIT",
"💰 WEKA PESA"
],
[
"💰 Coins",
"💰 Sarafu"
],
[
"💸 P2P TRANSFER",
"💸 UHAMISHO WA P2P"
],
[
"💸 WITHDRAWAL",
"💸 TOA PESA"
],
[
"💾 Save Photo",
"💾 Hifadhi Picha"
],
[
"💾 Save Video",
"💾 Hifadhi Video"
],
[
"📊 Check if tournament_id value is correct in URL",
"📊 Angalia kama thamani ya tournament_id ni sahihi kwenye URL"
],
[
"📊 Dashboard",
"📊 Dashibodi"
],
[
"📋 COPY",
"📋 NAKILI"
],
[
"📋 Copy My Code",
"📋 Nakili Msimbo Wangu"
],
[
"📋 The next game will be soon... Upcoming match: VS {1}",
"📋 Mchezo ujao itakuwa karibu... Mkutano unaokuja: VS {1}"
],
[
"📋 Playoff matches ready! Play them, then Knockout will follow...",
"📋 Playoff matches ready! Wacheza na kisha Knockout itakuja..."
],
[
"📌 Match Found!",
"📌 Mechi Imepatikana!"
],
[
"📎 Attach File",
"📎 Ambatisha Faili"
],
[
"📜 History",
"📜 Historia"
],
[
"📜 Match History",
"📜 Historia ya Mechi"
],
[
"📡 No Stream Right Now",
"📡 Hakuna Stream Sasa Hivi"
],
[
"📢 Billboard",
"📢 Ubao wa Matangazo"
],
[
"📢 LOBBY HUB: Host Code [ {1} ] | Stake allocation: {2} TOKEN. Ready for challenge.",
"📢 LOBBY HUB: Msimbo wa Host [ {1} ] | Mgao wa dau: TOKEN {2}. Tayari kwa pambano."
],
[
"📢 LOBBY HUB: {1} has opened a new lobby | Stake allocation: {2} TOKEN. Ready for challenge.",
"📢 LOBBY HUB: {1} amefungua lobby mpya | Stake allocation: {2} TOKEN. Ready for challenge."
],
[
"📤 Send",
"📤 Tuma"
],
[
"📥 Checking asphalt_participants table...",
"📥 Inakagua jedwali la asphalt_participants..."
],
[
"📩 1v1 Challenge from",
"📩 Pambano la 1v1 kutoka kwa"
],
[
"📱 Username: {1}",
"📱 Jina la mtumiaji: {1}"
],
[
"📷 Change Photo",
"📷 Badili Picha"
],
[
"🔄 Auto-check",
"🔄 Kagua-otomatiki"
],
[
"🔄 Convert Coins",
"🔄 Badilisha Sarafu"
],
[
"🔄 Looking for the next match...",
"🔄 Inatafuta match inayofuata..."
],
[
"🔄 Internal Transfer",
"🔄 Uhamisho wa Ndani"
],
[
"🔄 TRANSFER",
"🔄 HAMISHA"
],
[
"🔄 Transfer",
"🔄 Hamisha"
],
[
"🔄 Trying chess_participants...",
"🔄 Inajaribu chess_participants..."
],
[
"🔍 Registering on the grid... Please wait.",
"🔍 Inasajili kwenye grid... Tafadhali subiri."
],
[
"🔍 Tournament ID: {1}",
"🔍 ID ya Mashindano: {1}"
],
[
"🔍 Looking for three opponents... (0/3)",
"🔍 Tunatafuta wapinzani watatu... (0/3)"
],
[
"🔍 Looking for three opponents... ({1}/3)",
"🔍 Tunatafuta wapinzani watatu... ({1}/3)"
],
[
"🔎 Start Analyzing Results",
"🔎 Anza Kuchanganua Matokeo"
],
[
"🔎 Check Now (Manual)",
"🔎 Kagua Sasa (Manual)"
],
[
"🔒 Upload will unlock after 10 minutes of the match",
"🔒 Upload itafunguliwa baada ya dakika 10 za mechi"
],
[
"🔔 Notifications",
"🔔 Arifa"
],
[
"🔗 Testing Supabase connection...",
"🔗 Inajaribu muunganisho wa Supabase..."
],
[
"🔘 REFRESH",
"🔘 SASISHA"
],
[
"🔘 START TOURNAMENT",
"🔘 ANZA MASHINDANO"
],
[
"🔥 DUSK BATTLE NEWS",
"🔥 HABARI ZA DUSK BATTLE"
],
[
"🔥 DUSK CHESS NEWS",
"🔥 HABARI ZA DUSK CHESS"
],
[
"🔥 DUSK FOOTBALL NEWS",
"🔥 HABARI ZA DUSK FOOTBALL"
],
[
"🔥 DUSK RACING NEWS",
"🔥 HABARI ZA DUSK RACING"
],
[
"🔴 Expiring",
"🔴 Inakaribia kuisha"
],
[
"🔴 Recording Verification Glass",
"🔴 Kioo cha Hakiki ya Kurekodi"
],
[
"🔴 Opponent 1 Username",
"🔴 Jina la Mtumiaji la Mpinzani 1"
],
[
"🔴 Opponent 2 Username",
"🔴 Jina la Mtumiaji la Mpinzani 2"
],
[
"🔴 Opponent:",
"🔴 Mpinzani:"
],
[
"🔴 Red",
"🔴 Nyekundu"
],
[
"🔴 Red Coin",
"🔴 Sarafu ya Nyekundu"
],
[
"🔴 Red Tokens",
"🔴 Tokeni za Nyekundu"
],
[
"🔴 Red:",
"🔴 Nyekundu:"
],
[
"🔴 Red: {1}\\n",
"🔴 Nyekundu: {1}\\n"
],
[
"🔵 Alpha (Host):",
"🔵 Alpha (Mwenyeji):"
],
[
"🔵 Blue",
"🔵 Bluu"
],
[
"🔵 Blue Coin",
"🔵 Sarafu ya Bluu"
],
[
"🔵 Blue Tokens",
"🔵 Tokeni za Bluu"
],
[
"🔵 Blue:",
"🔵 Bluu:"
],
[
"🔵 Blue: {1}\\n",
"🔵 Bluu: {1}\\n"
],
[
"🔵 You:",
"🔵 Wewe:"
],
[
"🚀 Account created successfully! Please check your email inbox or spam folder for the verification link before logging in.",
"🚀 Akaunti imeundwa! Tafadhali angalia kikasha chako cha barua pepe au spam kwa kiungo cha uthibitisho kabla ya kuingia."
],
[
"🚀 Uploading video to Duskcore Storage...",
"🚀 Inapakia video kwenye Duskcore Storage..."
],
[
"🚀 Invitation sent to {1}! The system has saved your stake of 1 Coin.",
"🚀 Mwaliko umetumwa kwa {1}! Mfumo umehifadhi dau lako la Coin 1."
],
[
"🚀 Proceed with Deposit",
"🚀 Endelea na Kuweka Pesa"
],
[
"🚀 Send Request to Admin",
"🚀 Tuma Ombi kwa Admin"
],
[
"🚀 You joined the Crew Race! Room:",
"🚀 Umejiunga na Crew Race! Room:"
],
[
"🚗 ASPHALT UPDATE",
"🚀 TAARIFA ZA ASPHALT"
],
[
"🚨 WITHDRAW REQUEST",
"🚨 OMBI LA KUTOA PESA"
],
[
"🛒 Shop",
"🛒 Duka"
],
[
"🛸 Active Session: {1}",
"🛸 Kipindi Kinachoendelea: {1}"
],
[
"🟢 Auto-mode: checks itself every 20 seconds",
"🟢 Auto-mode: inajikagua yenyewe kila sekunde 20"
],
[
"🟢 MATCH LIVE! Click to join...",
"🟢 MECHI LIVE! Bofya kujiunga..."
],
[
"🟢 System turned on",
"🟢 Mfumo umewashwa"
],
[
"🟢 ONGOING MATCHES",
"🟢 MECHI ZINAZOENDELEA"
],
[
"🟢 ONGOING TOURNAMENTS",
"🟢 MASHINDANO YANAYOENDELEA"
],
[
"🟣 Omega (Team Mate):",
"🟣 Omega (Mwenza wa Timu):"
],
[
"🟣 Super Coin",
"🟣 Sarafu ya Super"
],
[
"🟣 Super Tokens",
"🟣 Tokeni za Super"
],
[
"🤝 Both late - Draw! 1 point each.",
"🤝 Wote mmechelewa - Sare! Pointi 1 kila mmoja."
],
[
"🤝 Draw!",
"🤝 Sare!"
],
[
"🤝 Team Mate Username",
"🤝 Jina la Mtumiaji la Mwenza wa Timu"
],
[
"🤝 Team Mate:",
"🤝 Mwenza wa Timu:"
],
[
"🤝 Both late - Draw! Each gets 1 point.",
"🤝 Wote wachelewa - Drawer! Kila mmoja kupata 1 point."
],
[
"🧠 DUSK MIND",
"🧠 AKILI YA DUSK"
],
[
"Forgot password?",
"Umesahau nenosiri?"
],
[
"Show password",
"Onyesha nenosiri"
],
[
"Hide password",
"Ficha nenosiri"
],
[
"Enter your email address first, then tap Forgot password?",
"Weka barua pepe yako kwanza, kisha bonyeza Umesahau nenosiri?"
],
[
"Password reset link sent! Please check your email inbox or spam folder.",
"Link ya kubadilisha nenosiri imetumwa! Tafadhali angalia inbox au spam ya barua pepe yako."
],
[
"Could not send reset link:",
"Imeshindwa kutuma link ya kubadilisha nenosiri:"
],
[
"DUSKCORE - Reset Password",
"DUSKCORE - Badilisha Nenosiri"
],
[
"Reset Password",
"Badilisha Nenosiri"
],
[
"New Password",
"Nenosiri Jipya"
],
[
"Confirm New Password",
"Thibitisha Nenosiri Jipya"
],
[
"Update Password",
"Hifadhi Nenosiri"
],
[
"Updating...",
"Inabadilisha..."
],
[
"Verifying reset link...",
"Inakagua link ya kubadilisha nenosiri..."
],
[
"Enter your new password below.",
"Weka nenosiri lako jipya hapa chini."
],
[
"This reset link is invalid or has expired. Please request a new one from the login page.",
"Link hii si sahihi au muda wake umeisha. Tafadhali omba nyingine kupitia ukurasa wa login."
],
[
"Passwords do not match!",
"Manenosiri hayafanani!"
],
[
"Password updated successfully! Please login with your new password.",
"Nenosiri limebadilishwa! Tafadhali login kwa nenosiri lako jipya."
],
[
"Could not update password:",
"Imeshindwa kubadilisha nenosiri:"
],
[
"Back to Login",
"Rudi kwenye Login"
]
];

  // ---------- current language ----------
  function readLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q && LANGS[q]) { localStorage.setItem(STORE_KEY, q); return q; }
      var v = localStorage.getItem(STORE_KEY);
      if (v && LANGS[v]) return v;
    } catch (e) {}
    return "en";
  }
  var lang = readLang();

  // ---------- helpers ----------
  function norm(s) { return String(s).replace(/\s+/g, " ").trim(); }
  var EDGE_PRE = /^[^\p{L}\p{N}{]*/u;
  var EDGE_SUF = /[^\p{L}\p{N}}]*$/u;
  function edges(s) {
    var pre = (s.match(EDGE_PRE) || [""])[0];
    var rest = s.slice(pre.length);
    var suf = (rest.match(EDGE_SUF) || [""])[0];
    return { pre: pre, core: rest.slice(0, rest.length - suf.length), suf: suf };
  }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  // ---------- build lookup tables ----------
  // dir "sw": english -> swahili,  dir "en": swahili -> english
  var T = {
    sw: { exact: new Map(), core: new Map(), pat: [], frag: null },
    en: { exact: new Map(), core: new Map(), pat: [], frag: null }
  };
  var HAS_PH = /\{\d+\}/;
  function addPair(dir, from, to) {
    var d = T[dir], k = norm(from);
    if (!k || k === norm(to)) return;
    if (HAS_PH.test(k)) {
      var order = [];
      var src = esc(k).replace(/\\\{(\d+)\\\}/g, function (m, n) { order.push(+n); return "(.+?)"; });
      try {
        d.pat.push({ re: new RegExp("^" + src + "$", "s"), order: order, to: to, len: k.length });
      } catch (e) {}
      return;
    }
    if (!d.exact.has(k)) d.exact.set(k, to);
    var ef = edges(k), et = edges(to);
    if (ef.core && et.core && ef.core.length >= 3 && !d.core.has(ef.core)) d.core.set(ef.core, et.core);
  }
  PAIRS.forEach(function (p) { addPair("sw", p[0], p[1]); addPair("en", p[1], p[0]); });
  ["sw", "en"].forEach(function (d) { T[d].pat.sort(function (a, b) { return b.len - a.len; }); });

  function fragList(dir) {
    var d = T[dir];
    if (d.frag) return d.frag;
    var list = [];
    d.exact.forEach(function (to, from) {
      if (from.length >= 10) list.push({ from: from, to: to });
    });
    list.sort(function (a, b) { return b.from.length - a.from.length; });
    d.frag = list.map(function (x) {
      return { re: new RegExp(esc(x.from).replace(/ /g, "\\s+"), "g"), to: x.to, from: x.from };
    });
    return d.frag;
  }

  function applyPattern(d, k) {
    for (var i = 0; i < d.pat.length; i++) {
      var p = d.pat[i], m = p.re.exec(k);
      if (m) {
        return p.to.replace(/\{(\d+)\}/g, function (all, n) {
          var idx = p.order.indexOf(+n);
          return idx >= 0 ? m[idx + 1] : all;
        });
      }
    }
    return null;
  }

  var cache = { sw: new Map(), en: new Map() };

  // Translate one piece of visible text (exact / edge-stripped / pattern / start-or-end fragment).
  function tText(str, dir) {
    if (dir !== "sw" && dir !== "en") return str;
    var s = String(str);
    if (!/[A-Za-z]/.test(s)) return s;
    var c = cache[dir], hit = c.get(s);
    if (hit !== undefined) return hit;
    var d = T[dir];
    var lead = (s.match(/^\s*/) || [""])[0], trail = (s.match(/\s*$/) || [""])[0];
    var k = norm(s), out = null;
    if (d.exact.has(k)) out = d.exact.get(k);
    if (out === null) out = applyPattern(d, k);
    if (out === null) {
      var e = edges(k);
      if (e.core && d.core.has(e.core)) out = e.pre + d.core.get(e.core) + e.suf;
      else if (e.core && e.core !== k) {
        var p2 = applyPattern(d, e.core);
        if (p2 !== null) out = e.pre + p2 + e.suf;
      }
    }
    if (out === null && k.length <= 160) {
      // long known phrase at the very start or end of the text (e.g. "Mchezaji: @NAME")
      var fr = fragList(dir);
      for (var i = 0; i < fr.length; i++) {
        var f = fr[i];
        if (k.indexOf(f.from) === 0) { out = d.exact.get(f.from) + k.slice(f.from.length); break; }
        if (k.length > f.from.length && k.lastIndexOf(f.from) === k.length - f.from.length) {
          out = k.slice(0, k.length - f.from.length) + d.exact.get(f.from); break;
        }
      }
    }
    var res = out === null ? s : lead + out + trail;
    if (c.size > 5000) c.clear();
    c.set(s, res);
    return res;
  }

  // Messages for alert/confirm/prompt: also replace known phrases anywhere inside the text.
  function tMessage(msg, dir) {
    if (msg === undefined || msg === null) return msg;
    var s = String(msg);
    var whole = tText(s, dir);
    if (whole !== s) return whole;
    var out = s, changed = false;
    // translate line by line first (messages often contain \n)
    out = out.split("\n").map(function (ln) {
      var t = tText(ln, dir);
      if (t !== ln) changed = true;
      return t;
    }).join("\n");
    var fr = fragList(dir);
    for (var i = 0; i < fr.length; i++) {
      fr[i].re.lastIndex = 0;
      if (fr[i].re.test(out)) { fr[i].re.lastIndex = 0; out = out.replace(fr[i].re, fr[i].to); changed = true; }
    }
    return changed ? out : s;
  }

  // ---------- DOM translation ----------
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1, PRE: 1, OPTION_VALUE: 1 };
  var ATTRS = ["placeholder", "title", "alt", "aria-label"];
  var textState = new WeakMap();   // text node -> {orig, applied}
  var attrState = new WeakMap();   // element   -> {attr: {orig, applied}}

  function skipped(node) {
    for (var el = node.nodeType === 1 ? node : node.parentNode; el && el.nodeType === 1; el = el.parentNode) {
      if (SKIP_TAGS[el.tagName] || el.isContentEditable || (el.hasAttribute && el.hasAttribute("data-no-i18n"))) return true;
    }
    return false;
  }

  function doText(node) {
    if (skipped(node)) return;
    var cur = node.data, st = textState.get(node);
    var orig = st && cur === st.applied ? st.orig : cur;
    var res = tText(orig, lang);
    if (res !== cur) node.data = res;
    textState.set(node, { orig: orig, applied: res });
  }

  function doAttrs(el) {
    if (el.nodeType !== 1 || skipped(el)) return;
    var names = ATTRS.slice();
    if (el.tagName === "INPUT" && /^(button|submit|reset)$/i.test(el.type || "")) names.push("value");
    var states = attrState.get(el);
    for (var i = 0; i < names.length; i++) {
      var a = names[i];
      if (!el.hasAttribute(a)) continue;
      var cur = el.getAttribute(a);
      states = states || {};
      var st = states[a];
      var orig = st && cur === st.applied ? st.orig : cur;
      var res = tText(orig, lang);
      if (res !== cur) el.setAttribute(a, res);
      states[a] = { orig: orig, applied: res };
    }
    if (states) attrState.set(el, states);
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) { if (skipped(root)) return; doAttrs(root); }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) doText(n); else doAttrs(n);
    }
  }

  var observer = null, applying = false;
  function startObserver() {
    if (observer || !window.MutationObserver) return;
    observer = new MutationObserver(function (records) {
      if (applying) return;
      applying = true;
      try {
        for (var i = 0; i < records.length; i++) {
          var r = records[i];
          if (r.type === "childList") {
            for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
          } else if (r.type === "characterData") {
            doText(r.target);
          } else if (r.type === "attributes") {
            doAttrs(r.target);
          }
        }
      } finally {
        observer.takeRecords();   // drop the records caused by our own edits
        applying = false;
      }
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS.concat(["value"])
    });
  }

  function applyAll() {
    applying = true;
    try { walk(document.documentElement); if (document.head) walk(document.head); }
    finally { if (observer) observer.takeRecords(); applying = false; }
    document.documentElement.setAttribute("lang", lang);
    refreshWidgets();
  }

  // ---------- alert / confirm / prompt ----------
  var _alert = window.alert, _confirm = window.confirm, _prompt = window.prompt;
  window.alert = function (m) { return _alert.call(window, tMessage(m, lang)); };
  window.confirm = function (m) { return _confirm.call(window, tMessage(m, lang)); };
  window.prompt = function (m, d) { return _prompt.call(window, tMessage(m, lang), d); };

  // ---------- language switch widgets ----------
  function setLang(l) {
    if (!LANGS[l] || l === lang) return;
    lang = l;
    try { localStorage.setItem(STORE_KEY, l); } catch (e) {}
    applyAll();
    try { window.dispatchEvent(new CustomEvent("duskcore:languagechange", { detail: { lang: l } })); } catch (e) {}
  }

  function refreshWidgets() {
    var btns = document.querySelectorAll("[data-dusk-lang]");
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute("data-dusk-lang") === lang;
      btns[i].setAttribute("aria-pressed", on ? "true" : "false");
      btns[i].style.background = on ? "#a020f0" : "transparent";
      btns[i].style.color = on ? "#000" : "#e9c8ff";
    }
    var sels = document.querySelectorAll("select[data-dusk-lang-select]");
    for (var j = 0; j < sels.length; j++) sels[j].value = lang;
  }

  function makeFloating() {
    if (document.getElementById("dusk-lang-switch")) return;
    var box = document.createElement("div");
    box.id = "dusk-lang-switch";
    box.setAttribute("data-no-i18n", "");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Language / Lugha");
    box.style.cssText = "position:fixed;left:10px;bottom:10px;z-index:2147483000;display:flex;align-items:center;" +
      "gap:2px;padding:3px;border-radius:999px;background:rgba(10,0,20,.85);border:1px solid rgba(160,32,240,.7);" +
      "box-shadow:0 0 12px rgba(160,32,240,.5);font:700 12px Arial,sans-serif;backdrop-filter:blur(6px)";
    var globe = document.createElement("span");
    globe.textContent = "🌐";
    globe.style.cssText = "padding:0 4px 0 6px;font-size:13px";
    box.appendChild(globe);
    [["en", "EN"], ["sw", "SW"]].forEach(function (x) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = x[1];
      b.title = LANGS[x[0]];
      b.setAttribute("data-dusk-lang", x[0]);
      b.style.cssText = "border:0;border-radius:999px;padding:5px 10px;cursor:pointer;font:inherit;letter-spacing:.5px";
      b.addEventListener("click", function () { setLang(x[0]); });
      box.appendChild(b);
    });
    document.body.appendChild(box);
  }

  // Optional full "setting" control: put <div id="lang-setting"></div> anywhere (profile page does).
  function makeSettingControl() {
    var host = document.getElementById("lang-setting");
    if (!host || host.getAttribute("data-built")) return;
    host.setAttribute("data-built", "1");
    host.setAttribute("data-no-i18n", "");
    var label = document.createElement("label");
    label.style.cssText = "display:block;margin-bottom:6px;font-weight:bold";
    var sel = document.createElement("select");
    sel.setAttribute("data-dusk-lang-select", "");
    sel.style.cssText = "width:100%;padding:10px;border-radius:8px;border:1px solid #a020f0;background:#000;color:#fff;font-size:14px";
    Object.keys(LANGS).forEach(function (k, i) {
      var o = document.createElement("option");
      o.value = k; o.textContent = (i + 1) + ": " + LANGS[k];
      sel.appendChild(o);
    });
    sel.addEventListener("change", function () { setLang(sel.value); });
    function setLabel() { label.textContent = lang === "sw" ? "🌐 Lugha" : "🌐 Language"; }
    setLabel();
    window.addEventListener("duskcore:languagechange", setLabel);
    host.appendChild(label); host.appendChild(sel);
    sel.value = lang;
  }

  function init() {
    makeFloating();
    makeSettingControl();
    applyAll();
    startObserver();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.DUSK_I18N = {
    get lang() { return lang; },
    languages: LANGS,
    setLang: setLang,
    t: function (s) { return tMessage(s, lang); }
  };
})();
