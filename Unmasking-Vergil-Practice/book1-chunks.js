// Book I pilot: clear each local obstacle before reading the whole sense unit.
const U=(prompt,choices,hint,feedback)=>({stage:1,type:'Unmask the expression',prompt,choices,answer:0,hint,feedback});
const BOOK1_DISTRACTORS={
  'Elevated synonym':['Poetic name or epithet','Metaphor or image','Compression','Poetic or alternate forms'],
  'Poetic name or epithet':['Elevated synonym','Omission (ellipsis)','Metaphor or image','Compression'],
  'Metaphor or image':['Elevated synonym','Compression','Poetic name or epithet','Participial phrasing'],
  'Compression':['Omission (ellipsis)','Participial phrasing','Metaphor or image','Separated word groups'],
  'Participial phrasing':['Compression','Omission (ellipsis)','Separated word groups','Poetic or alternate forms'],
  'Omission (ellipsis)':['Compression','Separated word groups','Participial phrasing','Poetic or alternate forms'],
  'Separated word groups':['Omission (ellipsis)','Participial phrasing','Compression','Poetic or alternate forms'],
  'Poetic or alternate forms':['Omission (ellipsis)','Separated word groups','Participial phrasing','Elevated synonym']
};
const BOOK1_DISTRACTOR_CURSOR={};
const T=(kind,bridge)=>{
  const pool=BOOK1_DISTRACTORS[kind],start=BOOK1_DISTRACTOR_CURSOR[kind]||0;
  BOOK1_DISTRACTOR_CURSOR[kind]=start+2;
  return {stage:2,type:'Identify the transformation',prompt:'Which transformation best describes what Virgil has done here?',choices:[kind,pool[start%pool.length],pool[(start+1)%pool.length]],answer:0,hint:'Use the replacement you just made, then distinguish it from the two plausible alternatives.',feedback:bridge};
};
const P=(prompt,choices,hint,feedback,kind,bridge)=>[U(prompt,choices,hint,feedback),T(kind,bridge)];
const G=(items,kind,bridge)=>[...items.map(args=>U(...args)),T(kind,bridge)];
const W=(prompt,choices,hint,feedback)=>({stage:3,type:'Read the whole idea',prompt,choices,answer:0,hint,feedback});
const B=(cite,lines,parts,whole)=>({cite,lines,questions:[...parts.flat(),W(...whole)]});

const BOOK1_CHUNK_DATA={
'Aeneid 1.1–33':[
B('1.1–4',[0,1,2,3],[
P('Arma literally means “weapons.” What larger subject does it introduce?',['Warfare','Farming','A particular shield'],'Think of the activity performed with arma.','Arma introduces warfare.','Compression','Arma → bellum. The equipment of war represents warfare as a whole, so this is compression.'),
P('In et terrīs … et altō, which noun must be understood with altō?',['marī','caelō','ventō'],'The phrase contrasts land with another place of travel.','Altō means altō marī, “on the deep sea.”','Omission (ellipsis)','Altō → altō marī. The noun is understood but unstated, so this is omission or ellipsis.'),
P('Which familiar form is concealed by superum?',['superōrum','superīs','superōs'],'The phrase means “by the power of the gods.”','Superum is the shortened genitive plural superōrum.','Poetic or alternate forms','Superum → superōrum. Virgil has used a shortened poetic form.'),
P('Which words belong together in saevae memorem Iūnōnis ob īram?',['saevae … Iūnōnis and memorem … īram','saevae … īram only','memorem … Iūnōnis only'],'Match case, number, and gender.','Saevæ modifies Iūnōnis; memorem modifies īram.','Separated word groups','The ordinary order is ob memorem īram saevae Iūnōnis. Virgil has separated both word groups.')
],['After clearing those obstacles, what establishes Aeneas’ situation?',['He is driven from Troy toward Italy and suffers because of fate and Juno’s anger','He willingly leaves Italy for Troy under Juno’s protection','He sings only about weapons stored at Troy'],'Combine profugus, fātō, iactātus, and ob īram.','Aeneas is a fate-driven exile traveling from Troy to Italy and battered on land and sea, especially because of Juno’s enduring anger.']),

B('1.5–7',[4,5,6],[
P('In genus unde Latīnum, what idea must be supplied after unde?',['From which the Latin race would arise','From which the Latin race fled','Where the Latin race was destroyed'],'Unde introduces the origin of the future people.','The phrase means “from which the Latin race would arise.”','Omission (ellipsis)','Genus unde Latīnum expands to genus unde Latīnum orerētur. The action is omitted.'),
P('What future developments are packed into Albānīque patrēs atque altae moenia Rōmae?',['The Alban ancestors and the walls of Rome','A war between Alba and Rome','The destruction of the Alban fathers'],'These nouns continue the sequence begun by genus Latīnum.','Vergil moves rapidly from the Latin race to Alba and Rome.','Compression','Generations of future history are compressed into a short sequence of names.')
],['What complete mission do these lines assign to Aeneas?',['He must suffer, found a city, bring his gods to Latium, and begin the line leading to Rome','He must abandon his gods and return to Troy','He must conquer Rome after the Alban fathers build it'],'Follow dum conderet and inferretque.','Aeneas’ suffering serves a future mission: city, gods, Latin descendants, Alba, and Rome.']),

B('1.8–11',[7,8,9,10],[
P('In quō nūmine laesō, what fuller idea does laesō express?',['Because a divinity had been offended','After a mortal queen had been praised','Although the Muse was silent'],'Laesō is a perfect passive participle.','The phrase asks what divinity had been offended.','Participial phrasing','Quō nūmine laesō uses a participle to compress a causal clause.'),
P('Whom does rēgīna deum identify?',['Juno','Venus','Dido'],'The preceding lines name the angry goddess.','Rēgīna deum is Juno.','Poetic name or epithet','Rēgīna deum → Iūnō. Her divine role replaces her name.')
],['What does the poet ask the Muse?',['Why Juno drove a famously dutiful man through so many hardships','Why Aeneas refused to leave Carthage','Why the gods felt no anger toward Troy'],'Connect quō nūmine laesō, quidve dolēns, and impulerit.','The poet asks what offense or grief made Juno force dutiful Aeneas through so many disasters.']),

B('1.12–16',[11,12,13,14,15],[
G([
['What is the urbs antīqua finally named at the beginning of the next line?',['Carthage','Troy','Rome'],'Karthāgō renames urbs antīqua.','The ancient city is Carthage.'],
['Which words mean that Juno valued Carthage even above Samos?',['posthabitā … Samō','dīves … bellī','Tiberīna … ōstia'],'Posthabēre means to place second.','Posthabitā Samō means “with Samos placed second.”']
],'Separated word groups','Both obstacles have the same cause: urbs antīqua … Karthāgō delays an apposition, and posthabitā … Samō interrupts an ablative group. Both are separated word groups.')
],['What picture of Carthage emerges?',['A wealthy, warlike city loved by Juno above every other land','A weak Trojan settlement near Rome','A peaceful city Juno intends to abandon'],'Combine its location, wealth, military character, and Juno’s preference.','Carthage is distant from Italy, powerful in war, and uniquely favored by Juno.']),

B('1.16–18',[15,16,17],[
P('What does hōc rēgnum … gentibus esse express?',['Juno wanted Carthage to rule the nations','Juno wanted the nations to destroy Carthage','Carthage had already conquered every nation'],'Hōc refers to Carthage; rēgnum is its hoped-for role.','Juno hopes Carthage will become a ruling power.','Compression','The fuller ambition “that Carthage should rule the nations” is compressed into hōc rēgnum gentibus esse.')
],['What does Juno already hope for Carthage?',['That it will rule the nations if fate permits','That it will surrender its arms to Rome','That it will move to Samos'],'Connect tendit, fovet, rēgnum, and gentibus.','Juno cherishes the hope of Carthaginian empire, although fate may resist her.']),

B('1.19–22',[18,19,20,21],[
P('What familiar place is meant by Tyriās … arcēs?',['Carthage','Troy','Rome'],'Carthage was founded by colonists from Tyre.','The “Tyrian citadels” are Carthage.','Poetic name or epithet','Tyriās arcēs → Karthāgō. An ethnic description replaces the place-name.'),
P('What idea is expressed by populum lātē regem bellōque superbum?',['A people ruling widely and proud in war','A king ruling one small city','A peaceful people subject to Carthage'],'Populum is described as regem, “ruling.”','The coming Roman people will exercise broad military power.','Compression','The future power of Rome is concentrated into populum … regem.')
],['What report frightens Juno?',['Trojan descendants will someday overthrow Carthage','Carthage will destroy Troy before Rome is founded','The Fates have made Juno queen of Rome'],'Follow Trōiānō ā sanguine, Tyriās arcēs, and excidiō Libyae.','Juno has heard that Trojan descendants will become a ruling people and destroy Carthage.']),

B('1.23–28',[22,23,24,25,26,27],[
P('Whom does Sāturnia identify?',['Juno','Venus','Dido'],'The daughter of Saturn remembers the Trojan War.','Sāturnia is Juno.','Poetic name or epithet','Sāturnia → Iūnō. A divine family title replaces her name.'),
P('Which familiar form lies beneath repostum?',['repositum','reportātum','respōnsum'],'The memory remains stored in her mind.','Repostum is a contracted form of repositum.','Poetic or alternate forms','Repostum → repositum. Internal letters have been dropped in a poetic contraction.'),
P('What is packed into iūdicium Paridis, iniūria fōrmae, genus invīsum, and Ganymēdis honōrēs?',['Juno’s accumulated grievances against Troy','A list of Roman victories','Reasons Juno protects the Trojans'],'Each phrase evokes an entire mythic story.','The list recalls several old insults to Juno.','Compression','Complete mythological stories are compressed into a rapid catalogue of names and injuries.')
],['Why does Juno continue to oppose the Trojans?',['Old injuries remain fixed in her mind','She has forgotten Troy but fears Aeneas personally','The Trojans recently attacked Carthage'],'Combine veteris memor bellī with what remains repostum.','Juno’s ancient political and personal grievances against Troy remain stored deep in her mind.']),

B('1.29–33',[28,29,30,31,32],[
P('What fuller clause is compressed by Hīs accēnsa?',['Because Juno was inflamed by these grievances','Although Juno had forgotten them','After the Trojans burned the sea'],'Accēnsa is a perfect passive participle.','Hīs accēnsa means “inflamed by these things.”','Participial phrasing','The participle accēnsa compresses a causal clause explaining Juno’s action.'),
P('Whom does rēliquiās Danaum atque immītis Achillī describe?',['The surviving Trojans','The surviving Greeks','The Carthaginians'],'They are remnants left by the Greeks and Achilles.','The phrase describes the Trojans as survivors.','Elevated synonym','Rēliquiae replaces Trōiānī with the emotionally charged “remnants.”'),
P('What idea lies beneath Tantae mōlis erat Rōmānam condere gentem?',['Founding Rome required immense effort','Rome was built from one enormous stone','Rome was founded without difficulty'],'Mōlēs can suggest a massive weight or undertaking.','Founding the Roman people was enormously difficult.','Metaphor or image','Abstract difficulty is pictured as a vast physical mass or weight.')
],['What is the result of Juno’s anger?',['She drives the surviving Trojans from Latium for years, making Rome difficult to found','She guides them directly to Latium','She forces the Greeks to rebuild Troy'],'Follow iactātōs, arcēbat, errābant, and Tantae mōlis.','Juno prolongs Trojan wandering and makes the foundation of Rome an immense struggle.'])],

'Aeneid 1.88–107':[
B('1.88–91',[0,1,2,3],[
G([
['What event lies beneath nūbēs caelumque diemque eripiunt ex oculīs?',['Clouds block the sailors’ view of sky and daylight','The sailors seize the sky','Daylight removes the clouds'],'Eripiunt makes darkness sound like violent seizure.','The clouds suddenly take sky and daylight from sight.'],
['What scene lies beneath pontō nox incubat atra?',['Black darkness settles over the sea','Night sails across the sea','The sea becomes calm'],'Incubāre literally means “lie upon.”','A black night lies heavily over the sea.']
],'Metaphor or image','Both expressions make the storm physically aggressive: the clouds “snatch” away light, and night “lies” heavily on the sea. Both are metaphors or images.'),
P('Which familiar form lies beneath intonuēre?',['intonuērunt','intonābunt','intonuerant'],'The subject is polī and the action is completed.','Intonuēre is intonuērunt.','Poetic or alternate forms','The poetic perfect ending -ēre appears in place of -ērunt.')
],['What happens to the Trojans?',['A storm removes light, fills the sky with thunder and lightning, and makes death seem immediate','A calm night lets them see the stars','They reach land before the clouds arrive'],'Combine eripiunt, incubat, intonuēre, micat, and mortem.','The storm abruptly overwhelms sight and sound until every sign threatens death.']),

B('1.92–96',[4,5,6,7,8],[
G([
['What does solvuntur frīgore membra express?',['Aeneas’ limbs go weak with fear','Aeneas calmly relaxes','Aeneas is warmed by courage'],'Frīgus can be the chill of terror.','Aeneas physically goes weak with fear.'],
['What idea does terque quaterque beātī intensify?',['Those who died at Troy were extraordinarily fortunate','Exactly seven men survived','The Trojans were fortunate to escape battle'],'The numbers intensify rather than count precisely.','Aeneas calls the dead many times blessed.']
],'Metaphor or image','Both expressions heighten emotion through imagery: fear becomes a bodily chill, while numerical repetition makes the dead “three and four times blessed.”'),
P('Which familiar form lies beneath duplicīs palmās?',['duplicēs palmās','duplicia palmā','duplicium palmārum'],'The adjective agrees with accusative plural palmās.','Duplicīs is duplicēs.','Poetic or alternate forms','The poetic accusative plural -īs appears in place of -ēs.'),
],['How does Aeneas react to the storm?',['He collapses in fear and envies those who died honorably at Troy','He confidently orders the fleet onward','He celebrates because the storm recalls Troy'],'Connect solvuntur membra with his exclamation about death at Troy.','Aeneas is terrified and wishes he had received an honorable death at Troy.']),

B('1.96–101',[8,9,10,11,12,13],[
G([
['Whom does Tȳdīde identify?',['Diomedes','Achilles','Hector'],'The ending means “son of Tydeus.”','Tȳdīde is Diomedes.'],
['What place is meant by Īliacīs campīs?',['The fields of Troy','The plains of Italy','The countryside near Carthage'],'Īlium is another name for Troy.','The “Ilian fields” are Troy’s battlefield.']
],'Poetic name or epithet','Tȳdīde replaces Diomedes with a patronymic, while Īliacīs campīs replaces Troy with a poetic geographic name. Both are poetic names or epithets.'),
P('What idea lies beneath animam hanc effundere dextrā?',['To kill me with your own hand','To pour a drink into my hand','To rescue my life'],'The object poured out is Aeneas’ life.','Aeneas wishes Diomedes had killed him.','Metaphor or image','Life is imagined as a liquid that can be poured out.')
],['What kind of death does Aeneas wish he had received?',['A heroic death at Troy among famous warriors','A peaceful death at Carthage','An anonymous death by drowning'],'Combine Tȳdīde, Īliacīs campīs, Hector, Sarpedon, and Simois.','Aeneas contrasts sea death with an honorable battlefield death at Troy.']),

B('1.102–107',[14,15,16,17,18,19],[
P('Who is understood with iactantī in Talia iactantī?',['Aeneas','The North Wind','Hector'],'The preceding speech belongs to Aeneas.','It means “while Aeneas was uttering such words.”','Omission (ellipsis)','Talia iactantī [Aeneae] omits a name recoverable from context.'),
G([
['What event does fluctūs ad sīdera tollit intensify?',['The waves rise terrifyingly high','The stars fall into the sea','The ship reaches the sky'],'Ad sīdera exaggerates their height.','The storm raises enormous waves.'],
['What sight lies beneath praeruptus aquae mōns?',['A towering, steep wave','A mountain on shore','A pile of broken oars'],'The mountain is made of water.','A huge wall of water follows the ship.']
],'Metaphor or image','Ad sīdera exaggerates the waves’ height, while aquae mōns turns a wave into a steep mountain. Both are metaphors or images.')
],['How does the fleet lose control?',['Wind strikes the sail, oars break, the ship turns broadside, and waves control the sailors','The sailors steer safely through calm water','Every sailor experiences the same gentle wave'],'Follow ferit, franguntur, avertit, and dat latus.','The ship’s equipment and orientation fail, leaving the sailors at the mercy of enormous waves.'])],

'Aeneid 1.494–508':[
B('1.494–497',[0,1,2,3],[
P('Whom does Dardaniō Aenēae identify?',['The Trojan Aeneas','The Carthaginian Aeneas','The Greek Aeneas'],'Dardanian points to Trojan ancestry.','Dardaniō is an ethnic description of Aeneas.','Poetic name or epithet','An epic ethnic title identifies Aeneas through his Trojan ancestry.'),
P('Which words together identify the approaching queen?',['rēgīna … forma pulcherrima Dīdō','Dardaniō … Aenēae','magna … catervā'],'Look for nominatives that rename one another.','Rēgīna and Dīdō stand in apposition.','Separated word groups','Dīdō is separated from rēgīna by the inserted description forma pulcherrima.'),
P('What clause lies beneath magnā iuvenum stipante catervā?',['While a great crowd of young men surrounded her','Because Dido dismissed every young man','Although Aeneas led the crowd'],'Stipante is a present participle.','A great crowd accompanies Dido.','Participial phrasing','The participle stipante compresses a full accompanying clause.')
],['What does Aeneas see?',['Dido approaches in beauty and authority, surrounded by young men','Diana enters the temple alone','The Trojan army drives Dido away'],'Combine rēgīna, Dīdō, incessit, and stipante catervā.','Aeneas sees Dido make a striking public entrance with a large retinue.']),

B('1.498–502',[4,5,6,7,8],[
P('To whom is Dido compared?',['Diana among the mountain nymphs','Juno among the gods','Venus guiding Aeneas'],'The comparison begins Qualis.','Dido is compared to Diana among the Oreads.','Metaphor or image','The extended Diana simile illuminates Dido’s beauty and leadership.'),
P('Which familiar form lies beneath deās … omnīs?',['deās … omnēs','deae … omnēs','deārum … omnium'],'Both words are accusative plural.','Omnīs is omnēs.','Poetic or alternate forms','The poetic accusative plural -īs appears in place of -ēs.'),
P('Whose joy is Lātōnae gaudia?',['Diana’s mother’s joy','Dido’s sister’s joy','Aeneas’ mother’s joy'],'Latona is Diana’s mother.','The joy belongs to Diana’s mother.','Omission (ellipsis)','Virgil names Latona but leaves her relationship to Diana unstated.')
],['What qualities does the simile transfer to Dido?',['Beauty, commanding presence, and joyful leadership','Fear, isolation, and reluctance','Anger toward the nymphs'],'Notice supereminet, exercet choros, and Latona’s joy.','Like Diana among the Oreads, Dido stands above her companions as an admired leader.']),

B('1.503–504',[9,10],[
P('What does instāns operī rēgnīsque futūrīs show Dido doing?',['Devoting herself to the work and her future kingdom','Abandoning the city for a hunt','Waiting for Aeneas to rule'],'Instāre with the dative expresses energetic attention.','Dido presses forward with building her realm.','Participial phrasing','Instāns uses a participle to compress Dido’s continuing public effort.')
],['How does Dido carry the Diana comparison into public life?',['She moves among her people while concentrating on the work of her future kingdom','She leaves her people to hunt','She gives her kingdom to Aeneas'],'Combine laeta ferebat, per mediōs, and instāns.','Dido’s Diana-like leadership appears in her energetic attention to the city.']),

B('1.505–508',[11,12,13,14],[
P('Whose temple is indicated by foribus dīvae?',['The goddess Juno’s','A mortal queen’s','Aeneas’ mother’s'],'The episode takes place in Juno’s temple.','Dīvae means “of the goddess,” Juno.','Poetic name or epithet','Dīvae → Iūnōnis. A divine title replaces the name.'),
P('Where does mediā testūdine templī place Dido?',['Beneath the temple’s central vaulted roof','Outside the city walls','At the edge of Diana’s forest'],'Testūdō literally means a tortoise shell.','Dido sits beneath the central vault.','Metaphor or image','Testūdō uses the image of a shell for an architectural vault.'),
P('What arrangement lies beneath saepta armīs soliōque altē subnixa?',['Dido is protected by armed guards and supported on a high throne','Dido hides under a shield','Dido abandons the throne'],'Both participles describe Dido as she sits.','Dido sits securely amid armed protection.','Participial phrasing','Saepta and subnixa compress two surrounding circumstances into participles.')
],['What complete picture of Dido closes the selection?',['An authoritative ruler administering justice and organizing civic labor','A private mourner hiding from her subjects','A warrior abandoning law'],'Combine the temple, throne, laws, and allocation of work.','Dido appears securely enthroned, dispensing law and organizing her new kingdom.'])]
};

// Book I: connect selected transformations to more precise poetic terms.
const BOOK1_DEVICE_QUESTIONS = [
  [
    "1.1–4",
    0,
    "In arma virumque canō, weapons stand for warfare as a whole.",
    "Synecdoche",
    "Hyperbaton",
    "Personification",
    "Weapons are one part of war, so the part stands for the whole."
  ],
  [
    "1.1–4",
    3,
    "In memorem … īram, the adjective and noun agree but are separated.",
    "Hyperbaton",
    "Ellipsis",
    "Anaphora",
    "The words belong together grammatically but are placed apart."
  ],
  [
    "1.23–28",
    1,
    "Compare repostum with repositum. What is the loss of the internal i called?",
    "Syncope",
    "Elision",
    "Ellipsis",
    "Syncope drops a sound inside a word; elision operates across word boundaries, and ellipsis omits a word or phrase."
  ],
  [
    "1.88–91",
    0,
    "In pontō nox incubat atra, night is pictured as a living being lying upon the sea.",
    "Personification",
    "Hyperbole",
    "Simile",
    "Giving night a lifelike action makes the darkness feel oppressive."
  ],
  [
    "1.96–101",
    0,
    "Tȳdīde identifies Diomedes through the name of his father, Tydeus.",
    "Patronymic",
    "Hyperbaton",
    "Synecdoche",
    "A patronymic is a name formed from the father's name."
  ],
  [
    "1.102–107",
    1,
    "Compare fluctūs ad sīdera tollit and praeruptus aquae mōns. Which devices appear, in that order?",
    "Hyperbole, then metaphor",
    "Metaphor, then hyperbole",
    "Simile, then personification",
    "Reaching the stars exaggerates the height; calling a wave a mountain is a metaphor."
  ],
  [
    "1.498–502",
    0,
    "Qualis introduces Diana among the Oreads in a comparison for Dido’s entrance that develops over several lines.",
    "Epic simile",
    "Personification",
    "Synecdoche",
    "The epic simile develops a whole scene around Diana to help us picture Dido."
  ]
];
const BOOK1_DEVICE_DEFINITIONS = {
  "Synecdoche": "a part stands for the whole",
  "Hyperbaton": "words that belong together are separated",
  "Personification": "something nonhuman is given a human or lifelike action",
  "Ellipsis": "an understood word or phrase is left out",
  "Anaphora": "the same word starts successive phrases or clauses",
  "Syncope": "a sound is dropped from inside a word",
  "Elision": "a sound is dropped where two words meet in verse",
  "Hyperbole": "deliberate exaggeration",
  "Simile": "an explicit comparison",
  "Patronymic": "a name formed from the name of one’s father",
  "Metaphor": "one thing is described as another"
};
for (const [lesson, [cite, after, lead, correct, wrong1, wrong2, feedback]] of BOOK1_DEVICE_QUESTIONS.entries()) {
  const names = [correct, wrong1, wrong2];
  const explain = name => name + ' — ' + BOOK1_DEVICE_DEFINITIONS[name];
  const chunk = Object.values(BOOK1_CHUNK_DATA).flat().find(c => c.cite === cite);
  const prior = chunk.questions.filter(q => q.type === 'Identify the transformation')[after];
  chunk.questions.splice(chunk.questions.indexOf(prior) + 1, 0, {
    stage: 2, type: 'Name the poetic device',
    prompt: lead.endsWith('?') ? lead : lead + ' Which poetic device is this?',
    choices: lesson < 4 ? names.map(explain) : names, answer: 0,
    hint: lesson === 4 ? names.map(explain).join('; ') : 'Look at what happens to the specific Latin expression in the question.',
    feedback: correct + ': ' + feedback
  });
}

// Refine the general word-order label once students have identified it.
{
  const opening = BOOK1_CHUNK_DATA['Aeneid 1.1–33'][0].questions;
  const hyperbaton = opening.findIndex(q => q.type === 'Name the poetic device' && q.prompt.includes('memorem'));
  if (hyperbaton >= 0) opening.splice(hyperbaton + 1, 0, {
    stage: 2, type: 'Specify the word-order pattern',
    prompt: 'Now look at all four words in saevae memorem Iūnōnis ob īram. Mark saevae and Iūnōnis as pair A, and memorem and īram as pair B. Ignoring ob, what pattern do the pairs make?',
    choices: ['Synchysis — interlocking pairs (ABAB)', 'Chiasmus — reversed pairs (ABBA)', 'Adjacent pairs (AABB)'],
    answer: 0,
    hint: 'Read the four paired words in the order in which they appear.',
    feedback: 'Synchysis: saevae (A), memorem (B), Iūnōnis (A), īram (B). Hyperbaton names the separation; synchysis specifies the interlocking pattern. Chiasmus would reverse the second pair: ABBA.'
  });
}

VERGIL_PASSAGES.filter(p=>p.cite.startsWith('Aeneid 1.')).forEach(p=>{p.chunks=BOOK1_CHUNK_DATA[p.cite]||[];});

// Book II read-along; the original lines remain in the course clean copy.
VERGIL_PASSAGES.splice(VERGIL_PASSAGES.findIndex(p=>p.cite.startsWith('Aeneid 4.')),0,{
  "cite": "Aeneid 2.40–56",
  "label": "Laocoön Warns the Trojans",
  "status": "AP selection · Read-along",
  "title": "Laocoön and the Trojan Horse",
  "source": "https://docs.google.com/document/d/1-hOkwIdvETEu1qGymGTPBoarqA1zRjhPbOfQw7t35mM/edit?usp=drivesdk",
  "chunks": [
    {
      "cite": "2.40–42",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "Who is doing the accompanying in magnā comitante catervā?",
          "choices": [
            "A large crowd",
            "Laocoön",
            "The Greek army"
          ],
          "answer": 0,
          "hint": "Catervā and comitante agree.",
          "feedback": "The crowd accompanies Laocoön as he rushes down."
        },
        {
          "stage": 2,
          "type": "Name the technique",
          "prompt": "Which transformation helps unpack magnā comitante catervā?",
          "choices": [
            "Participial phrasing",
            "Poetic name or epithet",
            "Separated word groups"
          ],
          "answer": 0,
          "hint": "Look at comitante.",
          "feedback": "The participle compresses an accompanying action."
        },
        {
          "stage": 2,
          "type": "Name the technique",
          "prompt": "What construction joins catervā and comitante?",
          "choices": [
            "Ablative absolute — an ablative noun and participle giving the circumstances",
            "Indirect statement — an accusative subject with an infinitive",
            "Relative clause — a clause introduced by a relative word"
          ],
          "answer": 0,
          "hint": "Both forms are ablative.",
          "feedback": "The ablative absolute means ‘with a large crowd accompanying him.’"
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "How does Laocoön arrive and address the Trojans?",
          "choices": [
            "He rushes down and reproaches them for their judgment.",
            "He enters quietly and praises their decision.",
            "He stays in the citadel and sends a messenger."
          ],
          "answer": 0,
          "hint": "Follow the movement and then the speech.",
          "feedback": "His urgent descent and reproach mark the danger he sees."
        }
      ]
    },
    {
      "cite": "2.43–44",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What does the question containing avectōs hostīs ask?",
          "choices": [
            "Do you believe the enemy has sailed away?",
            "Do you believe the enemy is arriving?",
            "Do you believe the enemy surrendered?"
          ],
          "answer": 0,
          "hint": "Read hostīs as accusative plural.",
          "feedback": "Hostīs is the enemy soldiers, the subject of the indirect statement."
        },
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "Whose deceit is meant by dolīs Danaum?",
          "choices": [
            "The Greeks’",
            "The Trojans’",
            "The gods’"
          ],
          "answer": 0,
          "hint": "Danaum is a genitive plural.",
          "feedback": "Danaum means ‘of the Greeks.’"
        },
        {
          "stage": 2,
          "type": "Name the technique",
          "prompt": "What do hostīs → hostēs and Danaum → Danaōrum have in common?",
          "choices": [
            "Poetic or alternate forms",
            "Separated word groups",
            "Omission (ellipsis)"
          ],
          "answer": 0,
          "hint": "The grammatical role stays the same.",
          "feedback": "Both are alternate endings."
        },
        {
          "stage": 2,
          "type": "Name the technique",
          "prompt": "Laocoön asks what the Trojans believe to challenge their judgment. What kind of questions are these?",
          "choices": [
            "Rhetorical questions — questions asked to make a point",
            "Apostrophe — direct address to someone absent or to a thing",
            "Hyperbole — deliberate exaggeration"
          ],
          "answer": 0,
          "hint": "Is he seeking new information or making a point?",
          "feedback": "The questions challenge the Trojans’ assumptions rather than seek information."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "Which two assumptions does he challenge?",
          "choices": [
            "That the Greeks have left and that their gifts are safe.",
            "That the Greeks will return and that the horse is dangerous.",
            "That Troy has fallen and that no one escaped."
          ],
          "answer": 0,
          "hint": "Consider both the enemy and the gift.",
          "feedback": "Laocoön doubts both the departure and the apparent goodwill."
        }
      ]
    },
    {
      "cite": "2.45–49",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What does the repeated aut do in lines 45–48?",
          "choices": [
            "It introduces alternative explanations.",
            "It supplies evidence for one settled explanation.",
            "It lists events in time order."
          ],
          "answer": 0,
          "hint": "Aut means ‘or.’",
          "feedback": "He proposes hidden Greeks, a siege device, or some other trick."
        },
        {
          "stage": 2,
          "type": "Name the technique",
          "prompt": "Which device describes aut recurring at the start of successive clauses?",
          "choices": [
            "Anaphora",
            "Asyndeton",
            "Hyperbole"
          ],
          "answer": 0,
          "hint": "Anaphora repeats an opening; asyndeton omits conjunctions; hyperbole exaggerates.",
          "feedback": "The repeated opening aut is anaphora. It stacks possible dangers."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "Why does Laocoön warn against trusting the horse?",
          "choices": [
            "Every explanation he offers leaves room for danger or deceit.",
            "He has already seen soldiers climb out.",
            "He knows exactly which explanation is true."
          ],
          "answer": 0,
          "hint": "Focus on why certainty is unnecessary.",
          "feedback": "Any of the alternatives is enough to justify caution."
        }
      ]
    },
    {
      "cite": "2.50–53",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What does alvus refer to in the spear episode?",
          "choices": [
            "The horse’s hollow interior",
            "Laocoön’s stomach",
            "The space under the city gate"
          ],
          "answer": 0,
          "hint": "Track where the spear lands.",
          "feedback": "The wooden horse has an interior pictured as a belly."
        },
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What produces the groan in line 53?",
          "choices": [
            "The hollow structure resonates after the blow.",
            "Laocoön cries out because he is wounded.",
            "The Trojans shout from the walls."
          ],
          "answer": 0,
          "hint": "Find the subject of the verbs of sounding.",
          "feedback": "The hollow spaces echo and give a groan."
        },
        {
          "stage": 2,
          "type": "Name the technique",
          "prompt": "What broad transformation helps decode the horse’s alvus?",
          "choices": [
            "Metaphor or image",
            "Poetic or alternate forms",
            "Omission (ellipsis)"
          ],
          "answer": 0,
          "hint": "A bodily term makes the structure easier to picture.",
          "feedback": "The image of a belly helps us picture the horse’s hollow interior."
        },
        {
          "stage": 2,
          "type": "Name the technique",
          "prompt": "What more precise device calls a wooden interior a belly without an explicit comparison?",
          "choices": [
            "Metaphor",
            "Simile",
            "Hyperbaton"
          ],
          "answer": 0,
          "hint": "Look at the word alvus itself.",
          "feedback": "Metaphor describes the wooden interior as a part of a body."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "What does the spear throw reveal?",
          "choices": [
            "The horse sounds hollow, but the sound alone does not establish what is inside.",
            "The spear exposes the Greek soldiers to view.",
            "It proves the horse is solid throughout."
          ],
          "answer": 0,
          "hint": "Separate what the Trojans hear from what they can know.",
          "feedback": "The impact draws attention to the interior without revealing its contents."
        }
      ]
    },
    {
      "cite": "2.54–56",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "Which familiar form corresponds to deum here?",
          "choices": [
            "deōrum",
            "deīs",
            "deōs"
          ],
          "answer": 0,
          "hint": "It means ‘of the gods.’",
          "feedback": "Deum is genitive plural."
        },
        {
          "stage": 2,
          "type": "Name the technique",
          "prompt": "Which transformation is present in deum → deōrum?",
          "choices": [
            "Poetic or alternate forms",
            "Omission (ellipsis)",
            "Separated word groups"
          ],
          "answer": 0,
          "hint": "Compare the endings.",
          "feedback": "Vergil uses the shorter genitive plural."
        },
        {
          "stage": 2,
          "type": "Name the technique",
          "prompt": "What does stāret imply about Troy in line 56?",
          "choices": [
            "Troy would still stand, but in fact it does not.",
            "Troy still stands, and Aeneas expects no change.",
            "Troy might fall at some future time."
          ],
          "answer": 0,
          "hint": "Read it as the result of the unreal condition.",
          "feedback": "The counterfactual presents a result that did not happen."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "What does Aeneas say could have gone differently?",
          "choices": [
            "The Trojans could have attacked the Greeks’ hiding place, and Troy would still stand.",
            "The Greeks could have taken Troy sooner by abandoning the horse.",
            "Laocoön could have saved Troy by welcoming the horse."
          ],
          "answer": 0,
          "hint": "Follow the condition through the result in line 56.",
          "feedback": "Looking back, Aeneas imagines that heeding Laocoön could have saved Troy."
        }
      ]
    }
  ]
});

// Second Book II read-along, immediately after the warning.
VERGIL_PASSAGES.splice(VERGIL_PASSAGES.findIndex(p=>p.cite==='Aeneid 2.40–56')+1,0,{
  "cite": "Aeneid 2.201–249",
  "label": "Laocoön, the serpents, and the horse",
  "status": "AP selection · Read-along",
  "title": "From Laocoön’s sacrifice to Troy’s last day",
  "source": "https://docs.google.com/document/d/1-hOkwIdvETEu1qGymGTPBoarqA1zRjhPbOfQw7t35mM/edit?usp=drivesdk",
  "chunks": [
    {
      "cite": "2.201–205",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What does sorte tell you about Laocoön’s appointment?",
          "choices": [
            "He was chosen by lot",
            "He inherited the office",
            "He volunteered"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "The ablative gives the means of selection."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "Which technique uses ductus to give the background to Laocoön’s sacrifice?",
          "choices": [
            "Participial phrasing — a participle condenses a clause",
            "Ellipsis — a word or phrase is omitted",
            "Hyperbole — deliberate exaggeration"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "Ductus gives the background: Laocoön had been selected as priest."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "What interrupts the sacrifice?",
          "choices": [
            "Two serpents approach from Tenedos",
            "The bull escapes",
            "A Greek fleet lands"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that two serpents approach from Tenedos."
        }
      ]
    },
    {
      "cite": "2.206–211",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What familiar ending appears as -īs in ardentīs?",
          "choices": [
            "-ēs, accusative plural",
            "-is, genitive singular",
            "-ibus, ablative plural"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "Ardentīs agrees with oculōs."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "What kind of change is ardentīs → ardentēs?",
          "choices": [
            "Poetic or alternate form — a different form with the same grammatical role",
            "Hyperbaton — separation of related words",
            "Personification — a lifelike act given to something nonhuman"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "The adjective keeps its case, number, and meaning."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "How does Aeneas make the approach feel threatening?",
          "choices": [
            "He adds the foam, fiery eyes, and flickering tongues",
            "He describes still water and sleeping creatures",
            "He hides the serpents until they strike"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that he adds the foam, fiery eyes, and flickering tongues."
        }
      ]
    },
    {
      "cite": "2.212–215",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What does depascitur suggest about the attack?",
          "choices": [
            "The serpent feeds on its victim’s limbs",
            "It shields the children with its body",
            "It releases its victim without biting"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "The verb describes feeding, here with a bite."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "Which technique lets Vergil compactly express the action in amplexus?",
          "choices": [
            "Participial phrasing",
            "Poetic alternate form",
            "Anaphora"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "A participle fits the act of embracing into the account of the attack."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "Who is attacked first?",
          "choices": [
            "Laocoön’s two sons",
            "Laocoön himself",
            "The crowd as a whole"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that laocoön’s two sons."
        }
      ]
    },
    {
      "cite": "2.216–219",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What is Laocoön doing when the serpents seize him?",
          "choices": [
            "Coming to help and carrying weapons",
            "Leading the boys away after the attack",
            "Summoning the snakes with a sacrifice"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "Subeuntem and ferentem describe him as he approaches."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "What device is created by bis at the start of both descriptions of the coils?",
          "choices": [
            "Anaphora",
            "Chiasmus",
            "Ellipsis"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "Anaphora repeats a word at successive openings. The repeated bis makes us count the coils."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "What happens to Laocoön’s rescue attempt?",
          "choices": [
            "The serpents seize him and wrap him in their coils",
            "He kills one of the serpents",
            "His sons escape while he distracts the serpents"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that the serpents seize him and wrap him in their coils."
        }
      ]
    },
    {
      "cite": "2.220–224",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What does ad sīdera tell you about Laocoön’s cries?",
          "choices": [
            "They are extremely loud",
            "They come from the sky",
            "They are silent prayers"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "The cries figuratively reach the stars."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "Which device is introduced by quālis in line 223?",
          "choices": [
            "Simile",
            "Metonymy",
            "Hyperbaton"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "Quālis explicitly compares Laocoön’s cries to the bellowing of a wounded sacrificial bull."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "Why is the bull comparison especially apt?",
          "choices": [
            "The priest who began by sacrificing a bull now sounds like a wounded victim",
            "The bull returns to protect him",
            "It makes his death seem calm"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that the priest who began by sacrificing a bull now sounds like a wounded victim."
        }
      ]
    },
    {
      "cite": "2.225–227",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "Whom does Trītōnidis identify?",
          "choices": [
            "Minerva",
            "Juno",
            "Venus"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "The shield and the goddess’s shrine identify Minerva."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "Which transformation is at work in Trītōnidis?",
          "choices": [
            "Poetic name or epithet",
            "Omission of a verb",
            "Separated word groups"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "Trītōnis is a poetic name for Minerva."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "Where do the serpents go after the attack?",
          "choices": [
            "To Minerva’s shrine, beneath the goddess’s feet and shield",
            "Back to Tenedos",
            "Into the wooden horse"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that to Minerva’s shrine, beneath the goddess’s feet and shield."
        }
      ]
    },
    {
      "cite": "2.228–231",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "Who claims that Laocoön deserved punishment?",
          "choices": [
            "The frightened Trojans",
            "Minerva speaking aloud",
            "Aeneas speaking for himself"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "Ferunt presents what people say, not a divine verdict."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "How does sacrum … robur make the horse sound?",
          "choices": [
            "It presents the wooden object as sacred",
            "It names the horse’s Greek builder",
            "It says the horse is made of bronze"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "The description reflects the Trojans’ interpretation of the object."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "What do the Trojans conclude about the spear throw?",
          "choices": [
            "They take the attack as punishment for striking the horse",
            "They take it as proof that Laocoön was right",
            "They decide the attack has nothing to do with the horse"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that they take the attack as punishment for striking the horse."
        }
      ]
    },
    {
      "cite": "2.232–236",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What action do the Trojans call for in ducendum?",
          "choices": [
            "The image must be brought in",
            "The image must be sent back to Tenedos",
            "The city must be abandoned"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "Ducendum conveys what they think ought to be done."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "Which form expresses necessity in ducendum and ōranda?",
          "choices": [
            "Gerundive",
            "Present active participle",
            "Perfect active infinitive"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "These gerundives convey what the Trojans insist must be done."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "How do the Trojans prepare for the horse?",
          "choices": [
            "They open the walls and equip it with wheels and ropes",
            "They barricade the gate",
            "They dismantle it outside the city"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that they open the walls and equip it with wheels and ropes."
        }
      ]
    },
    {
      "cite": "2.237–240",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What is the machine carrying in fēta armīs?",
          "choices": [
            "Weapons",
            "Sacrificial grain",
            "Wedding gifts"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "Armīs tells what the machine is full of."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "What device describes the horse as fēta, as if pregnant with weapons?",
          "choices": [
            "Metaphor",
            "Anaphora",
            "Hyperbaton"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "A bodily condition describes the cargo hidden inside the horse."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "What contrast marks the horse’s entrance?",
          "choices": [
            "The children sing while the horse enters ominously",
            "The children flee while the horse remains outside",
            "The Trojans hear the Greeks surrender"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that the children sing while the horse enters ominously."
        }
      ]
    },
    {
      "cite": "2.241–245",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What does quater tell us about the warning at the gate?",
          "choices": [
            "It happens four times",
            "It happens once",
            "It does not happen at all"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "The repeated numeral underlines repeated chances to notice."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "What device is Aeneas using when he directly addresses his homeland?",
          "choices": [
            "Apostrophe",
            "Simile",
            "Ellipsis"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "Apostrophe is direct address to an absent person or to something that cannot answer. Here Aeneas addresses Troy."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "What do the Trojans do despite the warning?",
          "choices": [
            "They press on and place the horse in the citadel",
            "They search the horse and find the soldiers",
            "They leave the horse outside overnight"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that they press on and place the horse in the citadel."
        }
      ]
    },
    {
      "cite": "2.246–249",
      "lines": [],
      "questions": [
        {
          "stage": 1,
          "type": "Unmask the expression",
          "prompt": "What does nōn umquam crēdita tell us about Cassandra?",
          "choices": [
            "The Trojans never believed her",
            "She refused to speak",
            "The Trojans finally believed her"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "The negative marks how her warnings are received."
        },
        {
          "stage": 2,
          "type": "Name or explain the technique",
          "prompt": "What is the effect of calling this the Trojans’ last day while they decorate the shrines?",
          "choices": [
            "It contrasts what Aeneas knows with what the celebrating Trojans know",
            "It suggests that the Trojans intentionally prepare for death",
            "It shows that the Greeks have already been defeated"
          ],
          "answer": 0,
          "hint": "Use the Latin and its immediate context.",
          "feedback": "The reader recognizes a disaster the celebrating Trojans do not; this is dramatic irony."
        },
        {
          "stage": 3,
          "type": "Read the whole idea",
          "prompt": "How does this selection close?",
          "choices": [
            "Cassandra goes unheard while the Trojans decorate the shrines",
            "Cassandra persuades the Trojans to remove the horse",
            "The Greeks publicly explain their plan"
          ],
          "answer": 0,
          "hint": "Reread the whole unit in your clean copy.",
          "feedback": "The passage shows that cassandra goes unheard while the Trojans decorate the shrines."
        }
      ]
    }
  ]
});

// Short read-along ranges and numbered Latin cues for Book II.
const BOOK2_CUES=[
  [
    "40–42",
    "40–42",
    "40: magnā comitante catervā"
  ],
  [
    "43–44",
    "42–44",
    "43: avectōs hostīs; 44: dolīs Danaum"
  ],
  [
    "45–49",
    "45–48",
    "45–48: aut",
    [
      0,
      1
    ],
    "What does Laocoön argue the horse might be?|A hiding place or a siege device|A Trojan shrine|A Greek ship"
  ],
  [
    "45–49",
    "47–49",
    "48: equō nē crēdite; 49: timeō Danaōs",
    [
      2
    ]
  ],
  [
    "50–53",
    "50–53",
    "51: alvum; 53: gemitum"
  ],
  [
    "54–56",
    "54–56",
    "54: deum; 56: stāret"
  ],
  [
    "201–205",
    "201–204",
    "201: ductus … sorte",
    [
      0,
      1
    ],
    "What is Laocoön doing before the serpents arrive?|Sacrificing a bull|Attacking the horse|Opening the gates"
  ],
  [
    "201–205",
    "203–205",
    "204: angues; 205: ad lītora tendunt",
    [
      2
    ]
  ],
  [
    "206–211",
    "206–209",
    "206: pectora … arrēcta; 209: spūmante salō",
    [],
    "How do the serpents approach?|Their chests rise above the waves|They travel over dry land|They remain still beneath the waves"
  ],
  [
    "206–211",
    "208–211",
    "210: ardentīs … oculōs"
  ],
  [
    "212–215",
    "212–215",
    "214: amplexus; 215: dēpascitur"
  ],
  [
    "216–219",
    "216–219",
    "216: subeuntem … ferentem; 218: bis … bis"
  ],
  [
    "220–224",
    "220–222",
    "222: ad sīdera",
    [
      0
    ],
    "What two things does Laocoön do at once?|He tries to tear apart the coils and cries out|He flees and calls his sons|He strikes the bull and prays"
  ],
  [
    "220–224",
    "222–224",
    "223: quālis mūgītus; 224: taurus",
    [
      1,
      2
    ]
  ],
  [
    "225–227",
    "225–227",
    "226: Trītōnidis"
  ],
  [
    "228–231",
    "228–231",
    "230: ferunt; 230–231: sacrum … rōbur"
  ],
  [
    "232–236",
    "232–234",
    "232: dūcendum … ōranda",
    [
      0,
      1
    ],
    "What do the Trojans do after calling for the image to be brought in?|They open the walls|They seal the gates|They burn it outside"
  ],
  [
    "232–236",
    "234–236",
    "235: rotārum; 236: vincula",
    [
      2
    ]
  ],
  [
    "237–240",
    "237–240",
    "237–238: māchina … fēta armīs"
  ],
  [
    "241–245",
    "241–244",
    "241: ō patria; 242–243: quater",
    [
      0,
      1
    ],
    "What warning do the Trojans ignore?|The horse stops and the weapons inside make a sound|Cassandra blocks the gate|The serpents return"
  ],
  [
    "241–245",
    "242–245",
    "244: īnstāmus tamen; 245: sistimus",
    [
      2
    ]
  ],
  [
    "246–249",
    "246–249",
    "247: nōn umquam crēdita; 248–249: ultimus … diēs"
  ]
];
for(const p of VERGIL_PASSAGES.filter(x=>x.cite.startsWith('Aeneid 2.'))){
  p.chunks=p.chunks.flatMap(c=>BOOK2_CUES.filter(([from])=>'2.'+from===c.cite).map(([,range,cue,indices,check])=>{
    const questions=(indices?indices.map(i=>c.questions[i]):c.questions).map(q=>({...q,prompt:'<small>Latin reference — '+cue+'</small><br>'+q.prompt}));
    if(check){const [prompt,...choices]=check.split('|');questions.push({stage:3,type:'Read the whole idea',prompt:'<small>Latin reference — '+cue+'</small><br>'+prompt,choices,answer:0,hint:'Reread this short range in your clean copy.',feedback:choices[0]+'.'});}
    const first = Number(p.cite.split('.')[1].split('–')[0]);
    const [start,end] = range.split('–').map(Number);
    const indexes = Array.from({length:end-start+1},(_,i)=>start-first+i);
    const lines = indexes.every(i=>i>=0 && typeof p.lines?.[i]==='string' && p.lines[i].trim()) ? indexes : [];
    return {...c,cite:'2.'+range,lines,questions};
  }));
}
