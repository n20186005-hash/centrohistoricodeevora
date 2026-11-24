import type { HeritagePlace } from './heritage';
import { heritageTranslations } from './heritageTranslations';

type Language = 'en' | 'zh' | 'mwl';
type DeepFields = Pick<HeritagePlace, 'observe' | 'management' | 'route' | 'photography' | 'access' | 'hours' | 'price' | 'faq'>;
type Entry = { observe: [string, string, string]; route: [string, string, string]; management: string; photography: string; access: string; hours: string; price: string };

// Each entry is place-specific. Administrative and ticket facts remain deliberately
// non-numeric because operating hours and admission prices may change.
const details: Record<Language, Record<string, Entry>> = {
  en: {
    'termas-romanas-de-evora':{observe:['The surviving walls of the laconicum','Evidence of heating beside the praefurnium','How the ruins sit within the present Town Hall'],route:['Enter the public area of Town Hall from Largo do Sertório','Follow municipal directions to the archaeological space','Walk onwards to Giraldo Square and the Roman Temple'],management:'Évora City Council oversees the Roman Baths archaeological remains within Town Hall and sets the public access conditions.',photography:'The contrast between ancient masonry and the civic building is rewarding. Ask about indoor photography and keep public passages clear.',access:'Évora Town Hall, Largo do Sertório, Évora, Portugal; enter through the municipal building.',hours:'Access follows the opening and visitor arrangements of the municipal building; check City Council notices.',price:'Official archaeological records describe free access with information; confirm current entry arrangements.'},
    'igreja-de-sao-vicente':{observe:['The church façade within the historic street','Religious details associated with Saint Vincent','The building’s scale beside neighbouring houses'],route:['Approach along the pedestrian streets of the old town','Observe the façade and check whether the entrance is open','Continue towards the Church of Mercy or Giraldo Square'],management:'The church is part of Évora’s religious heritage. The municipality publishes its history; local custodians determine worship and interior access.',photography:'Frame the façade together with the narrow street without blocking the doorway. Confirm indoor photography rules.',access:'Church of Saint Vincent, historic centre of Évora, Portugal; verify the pedestrian approach on the map.',hours:'The exterior is visible from the street; interior access depends on local opening and worship.',price:'No ticket is needed to see the street façade; interior visits follow local arrangements.'},
    'jardim-publico-de-evora':{observe:['The picturesque artificial ruins','Shady avenues and the Peace Olive Tree','Views towards the Palace of Dom Manuel'],route:['Enter by Rua da República or another authorised gate','Follow the avenues past the follies and Peace Olive Tree','Continue to the palace façade and São Francisco'],management:'Évora Public Garden is maintained by the Municipality of Évora, which manages its paths, planting, public facilities and event arrangements.',photography:'Use filtered light beneath the trees and frame the palace arches; do not climb into restricted ruins.',access:'Jardim Público, near Rua da República, Évora, Portugal.',hours:'Gate times and individual areas may change for municipal maintenance or events; check notices.',price:'Public garden access is generally free; exhibitions and special events may differ.'},
    'chafariz-das-portas-de-moura':{observe:['The sculpted stone structure and proportions','The fountain set in the surrounding square','The link to the Água de Prata water system'],route:['Start at a safe public viewing point in Largo das Portas de Moura','Walk around the square to compare the fountain with the façades','Continue towards the Cathedral or Holy Spirit Church'],management:'An urban heritage fountain maintained within Évora’s municipal public realm; the municipality provides historical information and works notices.',photography:'Include both the stone fountain and streetscape, avoiding the road surface and traffic.',access:'Largo das Portas de Moura, Évora, Portugal; reach it by the historic pedestrian streets.',hours:'Visible from public space subject to works and local circulation restrictions.',price:'No ticket required to view the fountain from the square.'},
    'igreja-do-espirito-santo-de-evora':{observe:['The seven round arches of the façade','The nave and carved chapels if open','Its close relationship with the historic college'],route:['Study the façade and the rhythm of its arches','Enter only permitted spaces when open and respect services','Walk onwards to the College of the Holy Spirit and Cathedral'],management:'This active religious church manages its own worship and visiting arrangements. The historic Brotherhood of Senhor Jesus dos Passos has its seat here; check with those responsible for access.',photography:'Frame all seven arches, and follow interior rules concerning flash and worship.',access:'Largo dos Colegiais 1, 7000-803 Évora, Portugal, beside the College of the Holy Spirit.',hours:'Interior access depends on worship and opening arrangements; confirm with the church.',price:'Exterior viewing from the street is free; interior conditions vary.'},
    'palacio-dos-duques-de-cadaval':{observe:['Five Shields Tower and older defensive masonry','Gothic and Manueline windows and battlements','The palace beside Lóios Church and the Roman Temple'],route:['Start at the Roman Temple and identify the palace towers','Use the official entrance on Rua Augusto Filipe Simões for authorised visiting areas','Continue to Lóios Church and the Cathedral square'],management:'The palace remains associated with the Dukes of Cadaval. Casa Cadaval coordinates the cultural and visitor spaces, while private residential areas remain separate.',photography:'Frame the towers from the Roman Temple area; respect indoor photo rules and private spaces.',access:'Rua Augusto Filipe Simões, 7000-845 Évora, Portugal, near the Roman Temple.',hours:'Visitor times and access can change for events; check the palace’s official notices.',price:'Museum and church visits may require tickets; consult the palace for current prices and concessions.'},
    'igreja-da-misericordia-de-evora':{observe:['Tile panels portraying the Works of Mercy','Gilded Baroque woodwork and painted scenes','The nave’s rectangular proportions'],route:['Start at Largo da Misericórdia and inspect the exterior','Follow the permitted interior circuit to view tiles and carving','Walk towards Giraldo Square or Graça Church'],management:'The church and museum belong to the historic Santa Casa da Misericórdia de Évora, which manages their heritage access, worship and conservation.',photography:'Check interior photography and flash restrictions; take care with reflections on glazed tiles.',access:'Largo da Misericórdia, historic Évora, Portugal; walk from Giraldo Square.',hours:'Church and museum access depends on religious services and local programming; confirm before visiting.',price:'Admission conditions vary with the areas open; consult the institution on site.'},
    'ermida-de-sao-bras':{observe:['A freestanding setting beyond the old walls','Late-Gothic volumes and buttresses','Manueline-Mudéjar details and the open Rossio setting'],route:['Walk from the Public Garden towards Rossio via public paths','View the chapel and buttresses from safe public areas','Return along the wall-side streets towards São Francisco'],management:'A religious heritage monument in Évora; the responsible religious institution determines internal access and conservation arrangements.',photography:'Use the surrounding open space for a full-building view; do not cross traffic lanes for a better angle.',access:'Rossio de São Brás area, outside the historic walls of Évora, Portugal.',hours:'The exterior is visible from public space; interior access depends on local religious arrangements.',price:'No ticket for viewing the exterior from public space; check conditions for any organised visit.'},
    'igreja-da-graca':{observe:['The monumental figures above the façade','The Renaissance portal and geometry','The church framed by nearby lanes'],route:['Approach through Travessa do Landim','Step back to compare the sculptures and entire façade','Continue on foot to Giraldo Square or São Francisco'],management:'The church is part of Évora’s religious heritage. The responsible institution sets access, conservation and worship conditions; consult local notices.',photography:'Step back to include the full sculpted crown. Avoid blocking narrow historic streets.',access:'Travessa do Landim, historic Évora, Portugal; walk from Giraldo Square.',hours:'The exterior is visible from public space; interior access depends on local opening.',price:'No charge to see the façade from the street; check interior admission locally.'},
    'igreja-dos-loios':{observe:['Gothic-Manueline doorway details','Narrative tile panels when interior access is permitted','The setting beside the Roman Temple and Cadaval Palace'],route:['Start at the Roman Temple','Find the permitted church visitor entrance','Continue past Largo do Marquês de Marialva to the Cathedral'],management:'The heritage institution responsible for the church defines visiting circuits, tickets and opening conditions.',photography:'Frame the historic exterior with the adjacent convent; ask before photographing interior tiles.',access:'Near Largo do Conde de Vila Flor and Cadaval Palace, historic Évora, Portugal.',hours:'Interior visiting depends on the heritage circuit schedule; confirm ahead.',price:'Interior admission may form part of a ticketed visit; check current terms.'},
    'colegio-do-espirito-santo':{observe:['The symmetrical cloister arcades','Connections between courtyards and teaching rooms','Historic masonry used by today’s university'],route:['Begin at the University’s indicated entrance','View cloisters from authorised public areas','Walk towards the Cathedral or Graça Church'],management:'The University of Évora manages the functioning academic building, its conservation and authorised cultural access.',photography:'Use the cloister’s symmetry for perspective; respect students, classes and restricted spaces.',access:'Largo dos Colegiais, Évora, Portugal.',hours:'University and heritage access follows the academic calendar; confirm with the institution.',price:'Visits and events are subject to university arrangements; verify any ticket conditions.'},
    'templo-romano-de-evora': { observe:['Corinthian capitals and column proportions','The raised stone podium','The relationship with Jardim Diana and the Cathedral'], route:['Start at Jardim Diana and examine the temple from the public area','Walk around the permitted viewpoints to compare the columns','Continue on foot to Évora Cathedral'], management:'Part of Évora’s historic heritage. Consult municipal heritage information for conservation work and any temporary restrictions.', photography:'Side light brings out the capitals. Photograph from public viewpoints without crossing protection barriers.', access:'Largo do Conde de Vila Flor, historic centre of Évora, Portugal. Walk from the Cathedral; old paving may be uneven.', hours:'The exterior can normally be viewed from public space; local restrictions may apply.', price:'No ticket is needed to view the remains from the public exterior.' },
    'se-catedral-de-evora': { observe:['The fortified façade and towers','The central dome above the roofline','The transition from cathedral square to surrounding lanes'], route:['Begin at the façade on the cathedral square','Follow the authorised visitor circuit, if open','Walk a few minutes to the Roman Temple'], management:'This is an active religious building. The cathedral administration sets visitor circuits, service times and ticket conditions.', photography:'The square offers views of the façade. Inside, follow photography rules and avoid disrupting worship.', access:'Largo do Marquês de Marialva, Évora, Portugal; an easy walk from the Roman Temple.', hours:'Tourist access varies, especially during religious celebrations; confirm with the Cathedral.', price:'Some interior and upper areas may require a paid ticket; verify current options.' },
    'aqueduto-da-agua-de-prata': { observe:['The repeating arches and changes in height','Sections absorbed into the urban streetscape','The Renaissance water structure on Rua Nova de Santiago'], route:['Begin near the water structure on Rua Nova de Santiago','Follow public streets beside one visible aqueduct section','Return through the historic centre without entering restricted areas'], management:'The Municipality of Évora carries out heritage maintenance and enhancement; individual sections may be under works.', photography:'Use a long view to show the rhythm of the arches. Stay on safe pavements and public ground.', access:'Rua Nova de Santiago is one useful starting point in Évora, Portugal; the aqueduct extends over several locations.', hours:'Visible exterior sections can be viewed from public roads; protected sections have separate access rules.', price:'Viewing from public streets is free; special organised access may differ.' },
    'muralhas-de-evora': { observe:['Differences in stonework across periods','Historic gates and road crossings','The relationship between defensive walls and the old town'], route:['Select a visible section at the edge of the historic centre','Examine gates and adjoining streets','Continue on public paths to a second section, avoiding private land'], management:'The walls form part of Évora’s urban heritage. Check municipal notices for works and restricted sections.', photography:'Oblique angles show wall thickness and street context; low sunlight enhances stone texture.', access:'Various points around historic Évora, Portugal. The map identifies the wall system, not a single entrance.', hours:'Exterior sections visible from public areas can be viewed subject to local conditions.', price:'Public exterior viewing is free; guided experiences may be charged separately.' },
    'praca-do-giraldo': { observe:['The fountain at the centre of the square','The long arcades and varied façades','Santo Antão Church at the end of the square'], route:['Start at the central fountain','Walk beneath the arcades, noticing the façades','Continue uphill to the Cathedral or south to São Francisco'], management:'A municipal public square; temporary event arrangements and traffic restrictions follow local notices.', photography:'Frame the fountain against the church or photograph the arcades in perspective while leaving walkways clear.', access:'Praça do Giraldo, 7000 Évora, Portugal; a central pedestrian landmark reached on foot.', hours:'The public square is freely accessible; individual businesses and events keep their own schedules.', price:'No charge for access to the public square.' },
    'capela-dos-ossos': { observe:['The arrangement of bones on walls and columns','The inscriptions and their message','The smaller chapel in relation to São Francisco Church'], route:['Arrive at São Francisco from Praça 1.º de Maio','Follow the signed admission and visitor route','Walk onward to the nearby Public Garden'], management:'The São Francisco institution manages admission, hours and photography rules for the chapel and its visitor circuit.', photography:'Check interior rules before taking photos; do not use flash where prohibited and respect the funerary setting.', access:'Praça 1.º de Maio, Évora, Portugal, within the São Francisco complex.', hours:'Entry and last-admission times vary; confirm the operator’s latest timetable.', price:'Tourist access is normally ticketed; check current rates and combined options.' },
    'igreja-de-sao-francisco': { observe:['The imposing façade and nave proportions','The church’s relationship with Praça 1.º de Maio','The adjoining Chapel of Bones within the ensemble'], route:['Study the church façade from Praça 1.º de Maio','Enter permitted areas without disturbing services','Continue to the Chapel of Bones or Public Garden'], management:'Church and museum areas follow their own visiting arrangements and worship calendar; follow on-site notices.', photography:'Photograph the exterior from the square; inside, follow the institution’s rules.', access:'Praça 1.º de Maio, Évora, Portugal.', hours:'Worship services can affect access and visiting times.', price:'Different spaces in the complex may have separate ticket conditions; check locally.' },
    'palacio-de-dom-manuel': { observe:['The surviving arcade and its stone details','How the building sits in the Public Garden','Interpretive spaces when exhibitions are open'], route:['Enter Jardim Público through an authorised gate','View the palace façade from the garden paths','Continue on foot to São Francisco Church'], management:'The municipality links the surviving palace to cultural programming and the city interpretation centre.', photography:'Use the garden greenery to frame the arches without blocking garden paths.', access:'Jardim Público, Évora, Portugal.', hours:'Garden and exhibition areas may have different opening times.', price:'Check municipal programmes for any admission conditions for exhibitions.' },
    'museu-frei-manuel-do-cenaculo': { observe:['Archaeological pieces from different regional periods','Art collections and their historical context','The architecture of the former Archbishop’s Palace'], route:['Start beside the Roman Temple in Largo do Conde de Vila Flor','Follow the museum exhibition circuit','Walk onward to the nearby Cathedral'], management:'The national museum has its own curatorial administration; confirm exhibitions, opening days and access policies.', photography:'Observe gallery notices; particular objects may have restrictions on photography or lighting.', access:'Largo do Conde de Vila Flor, 7000-804 Évora, Portugal.', hours:'Museum opening days and hours may change; consult institutional information.', price:'Tickets, concessions and free-entry rules depend on the museum’s current policy.' },
    'igreja-de-santo-antao': { observe:['The façade seen from Giraldo Square’s fountain','The church’s scale relative to adjoining arcades','The interior, only if accessible without disrupting worship'], route:['Look towards the church from the middle of Praça do Giraldo','Approach the entrance and check admission arrangements','Continue beneath the square’s arcades'], management:'An active religious building with locally managed worship and access conditions.', photography:'The fountain affords a frontal view of the façade; keep the entrance and foot traffic unobstructed.', access:'Praça do Giraldo, Évora, Portugal.', hours:'Opening depends on worship and local arrangements.', price:'Check entry conditions on site; tourist access is not necessarily permanent.' },
  },
  zh: {
    'termas-romanas-de-evora':{observe:['热浴室保存下来的墙体与空间轮廓','供热设施与 praefurnium 区域的联系','古罗马遗迹与现市政厅建筑的叠合'],route:['从塞尔托里奥广场进入市政厅公共入口','依照市政导览标识前往考古区域，不进入办公限制区','参观后步行前往吉拉尔多广场，再到罗马神庙'],management:'罗马浴场位于埃武拉市政厅内，遗址的保护和公共参观由埃武拉市政府负责管理。',photography:'可观察古代墙体与现代市政建筑的对比；室内摄影请遵从现场规定，不阻挡通道。',access:'葡萄牙埃武拉，塞尔托里奥广场（Largo do Sertório）市政厅内；入口在市政建筑中。',hours:'参观随市政厅开放与接待安排调整，请查看埃武拉市政府通知。',price:'官方考古记录标注有说明资料的免费参观，实际入内条件以市政厅当日安排为准。'},
    'igreja-de-sao-vicente':{observe:['嵌入老城街道的教堂立面','与圣文森特相关的宗教装饰','教堂与两侧住宅及步行道路的尺度关系'],route:['沿埃武拉老城步行街巷抵达教堂','从公共道路观察立面，若开放再确认内部参观条件','继续前往慈悲教堂或吉拉尔多广场'],management:'圣文森特教堂属于埃武拉宗教遗产，市政府提供建筑历史资料；宗教活动、室内开放及维护由当地相关管理人员安排。',photography:'可将教堂立面与街巷同框，勿堵塞出入口；进入室内须遵守摄影规定。',access:'葡萄牙埃武拉历史城区，圣文森特教堂；建议从地图核对实际步行路线。',hours:'街道上可观看外观，内部开放取决于当地管理和宗教活动。',price:'公共街道观赏立面无需门票；室内参观遵循现场规则。'},
    'jardim-publico-de-evora':{observe:['浪漫主义风格的仿古遗迹','林荫大道与和平橄榄树','面向曼努埃尔王宫的景观'],route:['从共和国街或其他允许的入口入园','沿步道观察仿古遗迹与和平橄榄树','继续至王宫正立面并步行前往圣方济各教堂'],management:'埃武拉公共花园由埃武拉市政府维护管理，负责园路、植物、公共设施与活动安排。',photography:'林荫下的柔和光线适合拍摄园景及王宫拱廊；不要进入封闭的仿古遗迹。',access:'葡萄牙埃武拉，共和国街附近的公共花园（Jardim Público）。',hours:'大门及园内区域可能因市政维护或活动调整开放时间，请查看现场公告。',price:'公共花园通常免费开放；展览和特殊活动可能另有安排。'},
    'chafariz-das-portas-de-moura':{observe:['石质雕塑、喷泉构图与比例','喷泉与穆拉门广场的空间关系','和银水渡槽供水工程的历史联系'],route:['从穆拉门广场安全的公共区域开始','沿广场边缘比较喷泉和周边立面','步行前往主教座堂或圣灵教堂'],management:'喷泉属于埃武拉市政公共空间内的城市遗产，市政府提供历史资料并负责相关公共区域维护。',photography:'将喷泉和街景纳入同一画面，避免站到车行道上取景。',access:'葡萄牙埃武拉，穆拉门广场（Largo das Portas de Moura）。',hours:'外观可从公共区域欣赏，施工和交通管理可能造成临时限制。',price:'从广场公共区域观赏喷泉无需门票。'},
    'igreja-do-espirito-santo-de-evora':{observe:['正立面的七个圆拱','开放时可见的中殿和木雕小堂','与邻近历史学院的关系'],route:['先观察正立面的拱券节奏','开放时只进入允许区域并尊重礼拜','继续步行至圣灵学院和主教座堂'],management:'这座仍用于宗教活动的教堂有独立礼拜与参观安排。历史悠久的 Senhor Jesus dos Passos 兄弟会以此为会址，开放事宜请向负责人员确认。',photography:'尽量完整拍摄七个拱券，室内遵守闪光灯和礼拜活动规定。',access:'葡萄牙埃武拉，学院广场1号（Largo dos Colegiais 1），邮编7000-803，毗邻圣灵学院。',hours:'室内开放取决于礼拜和管理安排，请向教堂核实。',price:'公共街道观赏外观免费；入内条件按现场规定。'},
    'palacio-dos-duques-de-cadaval':{observe:['五盾塔与早期防御石砌结构','哥特与曼努埃尔式窗户、城垛','宫殿与洛伊奥斯教堂及罗马神庙的位置关系'],route:['从罗马神庙开始观察宫殿塔楼','经奥古斯托·菲利佩·西蒙斯街的正式入口参观允许开放的区域','继续步行前往洛伊奥斯教堂和主教座堂广场'],management:'卡达瓦尔宫至今与公爵家族相连，Casa Cadaval 负责文化及游客开放空间；私人住宅与公开参观区域不同。',photography:'从罗马神庙附近构图可拍摄塔楼与宫殿轮廓；室内遵守摄影与私人空间规定。',access:'葡萄牙埃武拉，奥古斯托·菲利佩·西蒙斯街（Rua Augusto Filipe Simões），邮编7000-845。',hours:'开放与活动安排可能变化，请查看宫殿官方公告。',price:'博物馆及教堂参观可能需要门票，具体票种和优惠以宫殿公布为准。'},
    'igreja-da-misericordia-de-evora':{observe:['表现慈悲善行的历史瓷砖','巴洛克镀金木雕和绘画','长方形中殿的空间比例'],route:['从慈悲广场观察教堂外观','沿允许的室内路线欣赏瓷砖与木雕','步行前往吉拉尔多广场或恩典教堂'],management:'教堂与博物馆属于埃武拉慈悲善会（Santa Casa da Misericórdia de Évora）历史遗产，由该机构安排维护、礼拜和游客参观。',photography:'先确认室内拍摄及闪光灯规定，留意瓷砖反光和宗教活动。',access:'葡萄牙埃武拉历史中心，慈悲广场（Largo da Misericórdia），可从吉拉尔多广场步行抵达。',hours:'开放会受宗教仪式及活动影响，出发前联系管理机构确认。',price:'不同开放区域可能有不同票务规定，请查看现场公布的信息。'},
    'ermida-de-sao-bras':{observe:['古城墙外独立的建筑位置','晚期哥特式体量与扶壁','曼努埃尔—穆德哈尔式细节及罗西奥开阔场地'],route:['从公共花园沿公共步行路线前往罗西奥','从安全区域观察小堂与扶壁','沿城墙边道路返回圣方济各教堂方向'],management:'小堂属于埃武拉宗教历史遗产，具体的内部开放和维护安排由相关宗教管理机构负责。',photography:'周边开阔区域适合拍摄建筑全景；不要为取景横穿车行道。',access:'葡萄牙埃武拉，罗西奥圣布拉斯（Rossio de São Brás）一带，位于历史城墙外。',hours:'可从公共区域欣赏外观，入内取决于当地宗教开放安排。',price:'公共空间观看外观免费；特殊参观请现场确认。'},
    'igreja-da-graca':{observe:['正立面上方的大型雕塑','文艺复兴式门廊与几何比例','狭窄街巷对建筑的空间衬托'],route:['从兰丁横街步行抵达','退后观察完整立面与雕塑','继续前往吉拉尔多广场或圣方济各教堂'],management:'教堂属于埃武拉宗教历史遗产，开放、维护和礼拜安排由现场负责机构管理。',photography:'适当后退才能完整拍下高处雕塑；狭窄街道须保持通行。',access:'葡萄牙埃武拉历史中心，兰丁横街（Travessa do Landim），可从吉拉尔多广场步行抵达。',hours:'可从公共街道欣赏外观，室内开放以现场安排为准。',price:'从街道观看外观免费，内部参观条件请现场核实。'},
    'igreja-dos-loios':{observe:['哥特—曼努埃尔式入口细节','开放时可见的历史叙事瓷砖','教堂与罗马神庙、卡达瓦尔宫的邻近关系'],route:['从罗马神庙出发','按标识寻找允许使用的教堂参观入口','经马里亚尔瓦广场步行至主教座堂'],management:'教堂由相应遗产管理机构负责开放路线、票务和保护管理，游客须遵守现场规定。',photography:'可将教堂外观与旧修道院同框；室内瓷砖拍摄前先确认规则。',access:'葡萄牙埃武拉，孔德德维拉弗洛尔广场及卡达瓦尔宫附近。',hours:'内部参观依遗产开放安排而定，请提前确认。',price:'内部可能纳入收费参观路线，票价以管理单位公告为准。'},
    'colegio-do-espirito-santo':{observe:['回廊拱券的对称排列','庭院与教室之间的通道','仍用于大学教学的历史建筑细节'],route:['从大学指定入口进入','仅在允许区域观察庭院和回廊','步行前往主教座堂或恩典教堂'],management:'埃武拉大学管理该学院建筑、教学使用、维护与获准的文化参观活动。',photography:'利用回廊对称轴构图，尊重课堂、学生隐私及限制区域。',access:'葡萄牙埃武拉，学院广场（Largo dos Colegiais）。',hours:'开放随大学校历和活动调整，请向大学确认。',price:'专题导览与活动可能有独立条件，请向大学核对。'},
    'templo-romano-de-evora': {observe:['科林斯式柱头与柱身比例','支撑遗迹的高石台基','神庙与戴安娜花园及主教座堂的空间关系'],route:['从戴安娜花园开始，观察神庙的位置','沿开放的公共观景位置比较不同角度','步行前往附近的主教座堂'],management:'神庙属于埃武拉历史遗产；保护工程和临时限制请以市政府及现场公告为准。',photography:'侧光有助于呈现柱头雕刻；请在公共区域取景，不跨越保护围栏。',access:'葡萄牙埃武拉历史中心，孔德德维拉弗洛尔广场（Largo do Conde de Vila Flor）；老城石板路可能不平。',hours:'通常可在公共空间欣赏外观，现场可能有临时限制。',price:'从公共区域观看神庙外观无需门票。'},
    'se-catedral-de-evora': {observe:['带有防御特征的正立面及塔楼','屋顶轮廓上的中央穹顶','教堂广场与周围小巷的过渡'],route:['先在主教座堂广场观察建筑外观','按现场规定参观开放的室内或高处区域','步行数分钟前往罗马神庙'],management:'主教座堂仍用于宗教活动；参观路线、礼拜时间及票务由教堂管理单位安排。',photography:'广场适合拍摄正立面；进入室内请遵守摄影规定，避免打扰礼拜。',access:'葡萄牙埃武拉，马尔克斯德马里亚尔瓦广场（Largo do Marquês de Marialva）。',hours:'游客开放时段可能因宗教活动调整，请向教堂确认。',price:'部分室内及高处参观区域可能需要购票，请核对当前票种。'},
    'aqueduto-da-agua-de-prata': {observe:['连续拱券及高度变化','渡槽与城区街道、建筑的融合','新圣地亚哥街的文艺复兴时期供水设施'],route:['从新圣地亚哥街的供水设施出发','沿公共道路观赏一段清晰可见的渡槽','经老城街道返回，不进入封闭区域'],management:'埃武拉市政府负责相关遗产维护与活化；个别区段可能因施工而受限。',photography:'可用纵深构图表现拱券的节奏，拍摄时停留在安全的人行道。',access:'葡萄牙埃武拉，新圣地亚哥街（Rua Nova de Santiago）可作城区起点；渡槽分布很长。',hours:'公共道路可见的外部区段可观赏，受保护区域有独立规定。',price:'公共道路上的外观观赏免费；特殊组织参观可能另有收费。'},
    'muralhas-de-evora': {observe:['不同时期的石材砌筑差异','城门与现代道路的交汇处','防御边界与历史城区的关系'],route:['先选择古城边缘一段可见城墙','观察城门与两侧街道','沿公共道路前往另一段，不穿越私人土地'],management:'城墙属于城市遗产；维护工程和限制区域请查看市政府通知。',photography:'斜向构图可兼顾城墙厚度与街道背景，斜阳有利于表现石材纹理。',access:'葡萄牙埃武拉历史城区周边多处；地图展示城墙体系，并非唯一入口。',hours:'从公共空间可见的墙段可按现场条件欣赏。',price:'公共区域观看外观免费；导览活动可能另行收费。'},
    'praca-do-giraldo': {observe:['广场中央的喷泉','绵延的拱廊和不同时期的建筑立面','广场尽头的圣安当教堂'],route:['从中央喷泉开始','沿拱廊步行并观察店铺及建筑立面','向上步行至主教座堂，或向南前往圣方济各教堂'],management:'广场为市政公共空间；大型活动及交通管理可能实施临时安排。',photography:'可将喷泉与教堂同框，或沿拱廊拍摄纵深效果，注意保持通行。',access:'葡萄牙埃武拉，吉拉尔多广场（Praça do Giraldo），位于步行友好的老城中心。',hours:'广场公共空间通常可自由通行；店铺和活动各有营业时间。',price:'进入公共广场免费。'},
    'capela-dos-ossos': {observe:['墙体与柱子上的骨骼排列','铭文及其关于生命的寓意','小堂与相邻圣方济各教堂的尺度对比'],route:['从五月一日广场抵达圣方济各教堂','按入口标识和正式参观路线前进','参观后步行前往附近公共花园'],management:'骨教堂属于圣方济各建筑群；票务、开放及摄影由管理单位制定。',photography:'入内先确认摄影规则；如禁止闪光灯须遵守，并尊重纪念和宗教场所。',access:'葡萄牙埃武拉，五月一日广场（Praça 1.º de Maio），圣方济各教堂建筑群内。',hours:'开放时段与最后入场时间可能变化，出发前核对官方信息。',price:'游客参观通常需要门票，请确认当期价格及组合票。'},
    'igreja-de-sao-francisco': {observe:['正立面与宏大的中殿比例','建筑与五月一日广场的关系','同一建筑群内相邻的骨教堂'],route:['先从五月一日广场观察正立面','遵守宗教活动安排进入开放区域','继续前往骨教堂或公共花园'],management:'教堂及附属博物馆区域分别执行参观安排与礼拜日程，须遵守现场公告。',photography:'可从广场拍摄外部；室内拍摄应遵守管理单位规定。',access:'葡萄牙埃武拉，五月一日广场（Praça 1.º de Maio）。',hours:'宗教仪式可能影响入内及游览时间。',price:'建筑群的不同区域可能有不同票务条件，请向管理方核实。'},
    'palacio-de-dom-manuel': {observe:['保存的拱廊及石雕细部','王宫与公共花园的景观关系','展览开放时的城市解说空间'],route:['从允许通行的入口进入公共花园','沿园路观察王宫正立面','步行继续前往圣方济各教堂'],management:'王宫遗构与埃武拉市政府的文化活动及城市解说中心有关。',photography:'可利用花园植被衬托拱廊，勿阻挡园路。',access:'葡萄牙埃武拉公共花园（Jardim Público）。',hours:'花园与展览空间可能采用不同开放时间。',price:'展览或特殊参观是否收费应以市政活动公告为准。'},
    'museu-frei-manuel-do-cenaculo': {observe:['反映地区历史的各时期考古器物','艺术藏品及对应的历史说明','原大主教宫的建筑空间'],route:['从孔德德维拉弗洛尔广场的罗马神庙开始','按馆内展览动线参观','步行前往附近的主教座堂'],management:'国家博物馆有独立展陈与运营管理；请核对展览、闭馆日和入场条件。',photography:'请遵循展厅提示；部分藏品可能禁止摄影或使用额外照明。',access:'葡萄牙埃武拉，孔德德维拉弗洛尔广场，邮编7000-804。',hours:'博物馆开放日期及时间可能变化，请查看官方公告。',price:'门票、折扣和免费政策以博物馆当前规则为准。'},
    'igreja-de-santo-antao': {observe:['从吉拉尔多广场喷泉看到的正立面','教堂与相邻拱廊建筑的尺度差异','不影响礼拜前提下允许参观的室内区域'],route:['先从吉拉尔多广场中央观察教堂','走近入口并确认当日入内条件','沿广场拱廊继续游览'],management:'教堂仍用于宗教活动，礼拜及参观开放由现场管理单位安排。',photography:'从喷泉旁可拍摄正面视角，避免阻塞门口及行人通道。',access:'葡萄牙埃武拉，吉拉尔多广场（Praça do Giraldo）。',hours:'开放情况取决于礼拜及现场安排。',price:'请现场核对参观条件，不应假定全天开放。'},
  },
  mwl: {
    'termas-romanas-de-evora':{observe:['Las paredes de l laconicum','Las marcas de l calientamiento ne l praefurnium','Las ruínas dientro de la Câmara Municipal de agora'],route:['Antre ne ls Paços de l Cunceilho pul Largo do Sertório','Siga ls sinais municipales pa l espaço arqueológico','Continue a pie pa l Largo do Giraldo i l Templo Romano'],management:'La Câmara Municipal de Ébora cuida de ls restos arqueológicos de las termas i de las condiçones de acésso público.',photography:'Mire l cuntraste antre las piedras romanas i l edifício atual; cumpra las regras de fotografia dientro.',access:'Paços do Concelho, Largo do Sertório, Ébora, Pertual. L antrada ye pul edifício municipal.',hours:'L acésso depende de ls horários i das regras de ls Paços do Concelho.',price:'Ls registros arqueológicos anforman de acésso libre cun anformaçon; cumprobe las condiçones actuales.'},
    'igreja-de-sao-vicente':{observe:['La fachada de la eigreija ne la rua antiga','Ls pormenores religiosos de San Bicente','La relaçon culas casas i ls caminhos'],route:['Chegue a pie polas ruas de l centro stórico','Mire la fachada i cumprobe se l antrada stá abierta','Continue pa la Misericórdia ou l Largo do Giraldo'],management:'La eigreija faz parte de l património religioso de Ébora. L município publica la stória; ls responsáveis lhocales cuidan de l culto i de las besitas.',photography:'Fotografe la fachada cula rua, sien tapar la puorta. Dientro, cumpra las regras.',access:'Eigreija de San Bicente, centro stórico de Ébora, Pertual. Cumprobe l caminho ne l mapa.',hours:'L esterior puode ber-se de la rua; l antrior depende de la abertura i de l culto.',price:'La fachada puode mirar-se de graça; l acésso dientro sigun las regras lhocales.'},
    'jardim-publico-de-evora':{observe:['Las ruínas fingidas','Las alamedas i la Oliveira de la Paz','Las bistas pal Palácio de Dom Manuel'],route:['Antre pola Rua da República ou outra puorta permitida','Siga ls caminhos pa ber las ruínas i las árboles','Continue pa l palácio i São Francisco'],management:'L Jardim Público ye mantido pola Câmara Municipal de Ébora, que cuida de ls caminhos, las plantas i ls espaços públicos.',photography:'La lhuç antre las árboles ajuda a fotografar l jardim i ls arcos. Nun antre nas ruínas beçadas.',access:'Jardim Público, al pie de la Rua da República, Ébora, Pertual.',hours:'Las puortas i las zonas puoden tener restriçones por obras ou eventos; mire ls abisos.',price:'L jardim público ye geralmente de graça; eventos puoden tener regras própias.'},
    'chafariz-das-portas-de-moura':{observe:['La piedra i las formas de la fuonte','La fuonte ne l largo','La relaçon cul Aqueduto de l Água de Prata'],route:['Comece nun ponto público seguro de l largo','Mire la fuonte de defrentes lados','Siga pa la Sé ou pa la Eigreija de l Sprito Santo'],management:'L chafariz ye património urbano de Ébora i faz parte de l espaço público mantido pul município.',photography:'Fotografe la fuonte culas casas, sien parar ne l caminho de ls carros.',access:'Largo das Portas de Moura, Ébora, Pertual.',hours:'La fuonte puode ber-se de l espaço público, salbo obras ou restriçones.',price:'Nun hai bilhete pa mirar la fuonte de l largo.'},
    'igreja-do-espirito-santo-de-evora':{observe:['Ls siete arcos redondos de la fachada','La nave i las capelas si stán abertas','La relaçon cul Colégio de l Sprito Santo'],route:['Comece na fachada i mire ls arcos','Antre solo ne ls espaços permitidos i respete l culto','Siga a pie pal colégio i pa la Sé'],management:'La eigreija ten gestiçon religiosa própria. La Irmandade do Senhor Jesus dos Passos ten ende la sue sede; cumprobe l acésso culos responsáveis.',photography:'Fotografe ls siete arcos i respete las regras de l antrior.',access:'Largo dos Colegiais 1, 7000-803 Ébora, Pertual, al pie de l Colégio de l Sprito Santo.',hours:'L antrior depende de l culto i de la abertura lhocal.',price:'Ber la fachada de la rua ye de graça; l antrior ten regras própias.'},
    'palacio-dos-duques-de-cadaval':{observe:['La Torre de las Cinco Quinas i las piedras antigas','Las janelas góticas i manuelinas','La relaçon cula Eigreija de ls Lóios i l Templo Romano'],route:['Comece ne l Templo Romano i mire las torres','Baia pola antrada oficial de Rua Augusto Filipe Simões','Continue pa la eigreija i la Sé'],management:'L palácio cuntina lhigado a la família Cadaval. La Casa Cadaval trata de ls espaços culturales i de besita, separando las zonas pribadas.',photography:'Mire las torres de la zona de l Templo Romano i respete las regras dientro.',access:'Rua Augusto Filipe Simões, 7000-845 Ébora, Pertual.',hours:'Ls horários puoden mudar por eventos; cumprobe ls abisos de l palácio.',price:'L museu i la eigreija puoden pedir bilhete; cumprobe preços i descontos.'},
    'igreja-da-misericordia-de-evora':{observe:['Ls azulejos de las Obras de Misericórdia','La talha dourada i las pinturas','La forma de la nave'],route:['Comece ne l Largo da Misericórdia','Siga l percurso antrior permitido','Ande pa la Praça do Giraldo ou la Graça'],management:'La eigreija i l museu stan lhigados a la Santa Casa da Misericórdia de Ébora, que cuida de l património i de las besitas.',photography:'Cumprobe las regras de fotografia dientro i de l flash.',access:'Largo da Misericórdia, centro stórico de Ébora, Pertual.',hours:'L acésso depende de las celebraçones i de las atividades.',price:'Las cundiçones de bilhete dependen de ls espaços abiertos.'},
    'ermida-de-sao-bras':{observe:['L lhugar fuora de las muralhas','Ls contrafortes i las formas tardo-góticas','Ls detalhes manuelino-mudéjares'],route:['Siga de l Jardim Público pa l Rossio','Mire la ermida de lugares públicos seguros','Buolba por las ruas al pie de las muralhas'],management:'La ermida ye património religioso de Ébora. Ls responsáveis definen l acésso antrior i la cunserbaçon.',photography:'L espaço aberto dá buenas bistas; nun cruce las ruas de carros pa tirar retratos.',access:'Rossio de São Brás, fuora de las muralhas de Ébora, Pertual.',hours:'La parte de fuora puode ber-se de l espaço público; l antrior depende de la abertura.',price:'Ber la fachada de fuora ye de graça; outras besitas puoden tener regras.'},
    'igreja-da-graca':{observe:['Las figuras grandes de la fachada','La puorta i las formas de l Renacimiento','Las ruas estreitas de alredor'],route:['Benga pola Travessa do Landim','Mire la fachada de un punto mais distante','Siga pa la Praça do Giraldo ou São Francisco'],management:'La eigreija ye património religioso de Ébora. Ls responsáveis cuidan de l acésso, de la cunserbaçon i de l culto.',photography:'Afaste-se pa ber la fachada inteira i deixe passar las pessonas.',access:'Travessa do Landim, Ébora, Pertual; a pie de la Praça do Giraldo.',hours:'La fachada puode ber-se de la rua; l antrior depende de la abertura.',price:'Ber de la rua ye de graça; cumprobe bilhetes pa antrar.'},
    'igreja-dos-loios':{observe:['La puorta gótica i manuelina','Ls azulejos de stórias, si aberto','La relaçon cul Templo Romano i Cadaval'],route:['Comece ne l Templo Romano','Busque la antrada permitida pa la besita','Siga a pie pa la Sé'],management:'Ls responsáveis de l monumento definen ls percursos, bilhetes i horários.',photography:'Fotografe l edifício de fuora; pregunte antes de retratar ls azulejos dientro.',access:'Al pie de l Largo do Conde de Vila Flor, Ébora, Pertual.',hours:'L antrior depende de ls horários de besita; cumprobe antes.',price:'La antrada puode tener bilhete; cumprobe las cundiçones.'},
    'colegio-do-espirito-santo':{observe:['Ls arcos de l claustro','Ls pátios i las salas de studo','La bida académica ne l edifício antigo'],route:['Comece na antrada anformada pola unibersidade','Mire ls pátios nas zonas autorizadas','Siga pa la Sé ou la Graça'],management:'La Unibersidade de Ébora cuida de l edifício, de l ansino i de las besitas autorizadas.',photography:'Use la simetrie de ls arcos i respete las aulas i ls studiantes.',access:'Largo dos Colegiais, Ébora, Pertual.',hours:'Ls horários dependen de l calendario de la unibersidade.',price:'Cumprobe cula unibersidade las regras de besita i bilhetes.'},
    'templo-romano-de-evora': {observe:['Ls capitéis coríntios i las culunas','L podium alto de piedra','La relaçon cul Jardim Diana i la Sé'],route:['Comece ne l Jardim Diana','Mire l templo de defrentes pontos públicos','Siga a pie pa la Sé'],management:'L monumento faz parte de l património stórico de Ébora. Cumprobe las anformaçones de l município subre obras i restriçones.',photography:'La lhuç lateral amóstra ls capitéis. Tire retratos de ls espaços públicos sien passar las barreras.',access:'Largo do Conde de Vila Flor, Ébora, Pertual. Las ruas antigas puoden tener piedras dessiguales.',hours:'La parte de fuora ye bisible de l espaço público, salbo restriçones lhocales.',price:'Nun ye preciso bilhete pa mirar l monumento de fuora.'},
    'se-catedral-de-evora': {observe:['La fachada i las torres','La cúpula central','La relaçon antre la praça i las ruas'],route:['Comece na praça de la Sé','Siga l percurso de besita permitido','Baia a pie até l Templo Romano'],management:'La Sé ye un edifício de culto. Ls responsáveis definen ls horários, ls bilhetes i las regras de antrada.',photography:'La praça dá buenas bistas de la fachada. Dientro, respete l culto i las regras de fotografia.',access:'Largo do Marquês de Marialva, Ébora, Pertual.',hours:'Ls horários puoden mudar por causa de las celebraçones; cumprobe antias de ir.',price:'Alguns espaços puoden precisar de bilhete pago; confirme ls preços.'},
    'aqueduto-da-agua-de-prata': {observe:['La repetiçon i l altura de ls arcos','Las ruas i casas al pie de la estrutura','La caixa de augua de Rua Nova de Santiago'],route:['Comece na Rua Nova de Santiago','Siga por ruas públicas al pie de ls arcos','Buolba pal centro sien antrar an zonas beçadas'],management:'La Câmara Municipal de Ébora cuida de l aqueduto i puode fazer obras an defrentes troços.',photography:'Fotografe la repetiçon de ls arcos de un passeio público seguro.',access:'Rua Nova de Santiago, Ébora, Pertual. L aqueduto ten muitos troços i nun ua só antrada.',hours:'Ls troços de fuora puoden ber-se de las ruas públicas; zonas restritas ten regras própias.',price:'Ber de la rua ye de graça; outras besitas puoden tener custos.'},
    'muralhas-de-evora': {observe:['Las pedras de defrentes tiempos','Las puortas i torres antigas','Las ruas que cruzan las defesas'],route:['Escolha un troço ne l lhímite de la cidade stórica','Mire las puortas i las ruas','Siga por caminhos públicos até outro troço'],management:'Las muralhas son património de la cidade. Cumprobe ls abisos municipales subre cunserbaçon i acéssos.',photography:'Ua bista de lado amóstra la pedra i la rua; la lhuç baixa destaca las texturas.',access:'Defrentes pontos ne l centro stórico de Ébora, Pertual. Nun hai ua única antrada.',hours:'Ls troços bisibles de l espaço público puoden ser mirados segundo las cundiçones lhocales.',price:'La bista de fuora ye de graça; percursos guiados puoden ser pagos.'},
    'praca-do-giraldo': {observe:['La fuonte ne l meio de la praça','Ls arcos i las fachadas de las casas','La Eigreija de Santo Antão'],route:['Comece al pie de la fuonte','Ande por debaixo de ls arcos','Siga a pie pa la Sé ou pa São Francisco'],management:'La praça ye un espaço público de l município; festas i eventos puoden traer restriçones temporárias.',photography:'Amarre la fuonte i la eigreija na mesma bista, sien atrapalhar las pessonas.',access:'Praça do Giraldo, Ébora, Pertual; ne l centro de las ruas pedonales.',hours:'La praça pública ten acésso lhibre; ls negócios ten horários própios.',price:'Acésso a la praça de graça.'},
    'capela-dos-ossos': {observe:['Ls uossos nas paredes i pilares','Las anscriçones i l sou sentido','La relaçon cula grande Eigreija de São Francisco'],route:['Chegue pola Praça 1.º de Maio','Siga ls sinais de l percurso de besita','Depués ande até l Jardim Público'],management:'Ls responsáveis de l cun junto de São Francisco definen bilhetes, horários i regras de fotografia.',photography:'Pregunte se se puode fotografar dientro; respete las regras de l flash i l caráter funerário.',access:'Praça 1.º de Maio, Ébora, Pertual, ne l cun junto de São Francisco.',hours:'Ls horários i la última antrada puoden mudar; cumprobe antes de la besita.',price:'La besita turística ye normalmente paga; confirme ls bilhetes.'},
    'igreja-de-sao-francisco': {observe:['La grande fachada i la nave','La relaçon cula Praça 1.º de Maio','La Capela de ls Uossos al pie'],route:['Comece na fachada de la praça','Antre solamente ne ls espaços permitidos','Siga pa la Capela de ls Uossos ou l Jardim Público'],management:'La eigreija i ls espaços de museu ten regras de besita própias i horários de culto.',photography:'Fotografe de la praça; dientro, siga las regras de la eigreija.',access:'Praça 1.º de Maio, Ébora, Pertual.',hours:'Las celebraçones religiosas puoden mudar l acésso.',price:'Defrentes partes de l cun junto puoden tener bilhetes distintos.'},
    'palacio-de-dom-manuel': {observe:['La galaria i ls arcos que restan','La arquitetura ne l Jardim Público','Ls espaços culturais quando abiertos'],route:['Antre ne l jardim por ua puorta permitida','Mire la fachada de l palácio','Siga a pie pa São Francisco'],management:'L município de Ébora usa l edifício pa atividades culturales i anformaçon subre la cidade.',photography:'Use las árboles de l jardim pa enquadrar ls arcos, sien tapar ls caminhos.',access:'Jardim Público, Ébora, Pertual.',hours:'L jardim i las sposiçones puoden tener horários defrentes.',price:'Cumprobe las regras de las atividades municipales pa saber se hai bilhete.'},
    'museu-frei-manuel-do-cenaculo': {observe:['Peças arqueológicas de defrentes tiempos','Las coleçones de arte','L antigo Paço Arquiepiscopal'],route:['Comece al pie de l Templo Romano','Siga l percurso de las salas de l museu','Continue a pie até la Sé'],management:'L museu nacional ten gestiçon própia. Cumprobe las sposiçones, ls horários i las regras de acésso.',photography:'Siga ls sinais nas salas; alguas peças ten restriçones de fotografia.',access:'Largo do Conde de Vila Flor, 7000-804 Ébora, Pertual.',hours:'Ls dies i horários de abertura puoden mudar; cunsulte l museu.',price:'Bilhetes i descontos sigun las regras atualizadas de l museu.'},
    'igreja-de-santo-antao': {observe:['La fachada bista de la fuonte','La altura de la eigreija al pie de ls arcos','L antrior si stá abierto i nun hai culto'],route:['Mire la eigreija de l meio de la praça','Chegue a la puorta i confirme l acésso','Continue por debaixo de ls arcos'],management:'La eigreija ten culto i regras lhocales de abertura. Cumprobe las condiçones ne l lhugar.',photography:'La fuonte dá ua bista de frente; nun atrapalhe las antradas.',access:'Praça do Giraldo, Ébora, Pertual.',hours:'L acésso depende de l culto i de las condiçones lhocales.',price:'Cumprobe las regras de antrada; la abertura turística nun ye permanente.'},
  },
};

const additionalDetails: Record<Language, Record<string, DeepFields>> = {
  "en": {
    "teatro-garcia-de-resende": {
      "observe": [
        "From the stalls, the tiers of boxes frame the audience as part of the spectacle.",
        "Scenic artist Luigi Manini contributed to the painted stage curtain."
      ],
      "management": "Centro Dramático de Évora (CENDREV) manages the theatre. Check its programme to distinguish public visits from rehearsals and performances.",
      "route": [
        "Walk from Praça do Giraldo up Rua Nova to the theatre square.",
        "Follow the frontage to the box office and check whether your performance or visit includes the auditorium."
      ],
      "photography": "Photograph from permitted spaces and ask before photographing interiors.",
      "access": "Praça Joaquim António de Aguiar, Évora, Portugal",
      "hours": "Check the scheduled session with the organiser.",
      "price": "Ask the organiser for the price of the specific session.",
      "faq": [
        {
          "question": "Does an open box office mean I can enter the hall?",
          "answer": "Ask at the box office first. Ticket sales can take place while the auditorium is closed."
        },
        {
          "question": "Where should I start the walk?",
          "answer": "Walk from Praça do Giraldo up Rua Nova to the theatre square."
        },
        {
          "question": "What deserves a closer look?",
          "answer": "From the stalls, the tiers of boxes frame the audience as part of the spectacle. Scenic artist Luigi Manini contributed to the painted stage curtain."
        }
      ]
    },
    "museu-do-relogio": {
      "observe": [
        "Compare a pocket watch with a clock designed for a room.",
        "Look for the winding point, the position of the dial and the case that protects the movement."
      ],
      "management": "Museu do Relógio runs the collection and works with watchmakers on repairs. Check the opening hours specifically for its Évora branch.",
      "route": [
        "From Praça do Giraldo turn into Rua de Serpa Pinto and stop at number 6.",
        "Find the museum entrance in Palácio do Barrocal and follow the display cases inside."
      ],
      "photography": "Photograph from permitted spaces and ask before photographing interiors.",
      "access": "Rua de Serpa Pinto 6, 7000-505, Évora, Portugal",
      "hours": "Check with the institution before travelling.",
      "price": "Check admission conditions at the entrance.",
      "faq": [
        {
          "question": "Do the Serpa and Évora branches share an entrance?",
          "answer": "They are in different towns. Check the branch named on the booking before you travel."
        },
        {
          "question": "Where should I start the walk?",
          "answer": "From Praça do Giraldo turn into Rua de Serpa Pinto and stop at number 6."
        },
        {
          "question": "What deserves a closer look?",
          "answer": "Compare a pocket watch with a clock designed for a room. Look for the winding point, the position of the dial and the case that protects the movement."
        }
      ]
    },
    "biblioteca-publica-de-evora": {
      "observe": [
        "Notice how desks and shelving relate in a working reading room.",
        "Many holdings must be requested through the catalogue and will never be on an open display shelf."
      ],
      "management": "Part of the National Library of Portugal, Évora Public Library handles reader registration and supervised access to rare material.",
      "route": [
        "Cross Largo do Conde de Vila Flor from the Roman Temple towards the library.",
        "At reception ask which spaces serve readers, exhibitions or special collections."
      ],
      "photography": "Photograph from permitted spaces and ask before photographing interiors.",
      "access": "Largo do Conde de Vila Flor, Évora, Portugal",
      "hours": "Check with the institution before travelling.",
      "price": "Check admission conditions at the entrance.",
      "faq": [
        {
          "question": "Can I browse an incunable on an open shelf?",
          "answer": "Ask about the particular volume. Conservation may require permission or consultation of a digital copy."
        },
        {
          "question": "Where should I start the walk?",
          "answer": "Cross Largo do Conde de Vila Flor from the Roman Temple towards the library."
        },
        {
          "question": "What deserves a closer look?",
          "answer": "Notice how desks and shelving relate in a working reading room. Many holdings must be requested through the catalogue and will never be on an open display shelf."
        }
      ]
    },
    "palacio-barahona": {
      "observe": [
        "Compare the window scale and arrangement of floors with the neighbouring houses.",
        "Step back across the square to see the full elevation."
      ],
      "management": "The Évora Court of Appeal occupies the palace. The municipality names Fidelidade as the owner. Judicial access and heritage visits have different arrangements.",
      "route": [
        "From Praça do Giraldo follow Rua da República downhill to numbers 141–143.",
        "Stop opposite the court frontage, leaving its steps and doors clear."
      ],
      "photography": "Photograph from permitted spaces and ask before photographing interiors.",
      "access": "Rua da República 141–143, Évora, Portugal",
      "hours": "View the exterior from public space and check permission before entering.",
      "price": "Viewing from the public street is free.",
      "faq": [
        {
          "question": "Must I enter the court to see the palace?",
          "answer": "The elevation is visible from the square. Only count on interior access for an expressly authorised visit."
        },
        {
          "question": "Where should I start the walk?",
          "answer": "From Praça do Giraldo follow Rua da República downhill to numbers 141–143."
        },
        {
          "question": "What deserves a closer look?",
          "answer": "Compare the window scale and arrangement of floors with the neighbouring houses. Step back across the square to see the full elevation."
        }
      ]
    },
    "igreja-e-convento-de-santa-clara": {
      "observe": [
        "Find the Franciscan emblems on the granite doorways and the open brick latticework of the towers.",
        "Their airy pattern contrasts with the solid walls of the enclosure."
      ],
      "management": "The former convent houses Escola Básica de Santa Clara. The school controls access to its grounds; church access is separate from the school day.",
      "route": [
        "Walk west from Praça do Giraldo along Rua de Serpa Pinto to number 107.",
        "View the portals from the pavement and follow only the public perimeter."
      ],
      "photography": "Photograph from permitted spaces and ask before photographing interiors.",
      "access": "Rua de Serpa Pinto 107, 7000-537, Évora, Portugal",
      "hours": "View the exterior from public space and check permission before entering.",
      "price": "Viewing from the public street is free.",
      "faq": [
        {
          "question": "Is the cloister a public shortcut?",
          "answer": "Stay out of the school grounds. You can see the church exterior without crossing the school."
        },
        {
          "question": "Where should I start the walk?",
          "answer": "Walk west from Praça do Giraldo along Rua de Serpa Pinto to number 107."
        },
        {
          "question": "What deserves a closer look?",
          "answer": "Find the Franciscan emblems on the granite doorways and the open brick latticework of the towers. Their airy pattern contrasts with the solid walls of the enclosure."
        }
      ]
    },
    "igreja-do-salvador-do-mundo": {
      "observe": [
        "Compare the modern street line with the surviving medieval tower and small cloister.",
        "Inside the church, when accessible, tiled altar fronts evoke Indo-Portuguese textiles."
      ],
      "management": "The municipality records the complex and directs heritage enquiries to Alentejo's cultural services. Check at the church before relying on interior access.",
      "route": [
        "Start at the town hall on Praça do Sertório and find the Salvador church.",
        "Continue to Rua da Olivença and locate the post office to understand how much convent space disappeared."
      ],
      "photography": "Photograph from permitted spaces and ask before photographing interiors.",
      "access": "Rua do Salvador 2, 7000-509, Évora, Portugal",
      "hours": "View the exterior from public space and check permission before entering.",
      "price": "Viewing from the public street is free.",
      "faq": [
        {
          "question": "Why are the post offices on this walk?",
          "answer": "The new street and post office occupied convent space after the twentieth-century demolitions."
        },
        {
          "question": "Where should I start the walk?",
          "answer": "Start at the town hall on Praça do Sertório and find the Salvador church."
        },
        {
          "question": "What deserves a closer look?",
          "answer": "Compare the modern street line with the surviving medieval tower and small cloister. Inside the church, when accessible, tiled altar fronts evoke Indo-Portuguese textiles."
        }
      ]
    },
    "igreja-de-sao-tiago": {
      "observe": [
        "Find the mounted saint above the doorway between the towers.",
        "A station of the cross dated 1722 draws the eye around the side to the route of a procession."
      ],
      "management": "The municipal inventory records its former parish and collegiate roles. The church sets arrangements for worship and permission for photography inside.",
      "route": [
        "From Largo do Conde de Vila Flor follow the streets to Largo de S. Tiago.",
        "Step back to read the pediment and follow the side wall along the pavement to the station of the cross."
      ],
      "photography": "Photograph from permitted spaces and ask before photographing interiors.",
      "access": "Largo de S. Tiago, 7000-509, Évora, Portugal",
      "hours": "View the exterior from public space and check permission before entering.",
      "price": "Viewing from the public street is free.",
      "faq": [
        {
          "question": "Where is the station of the cross?",
          "answer": "Look on the side wall. The mounted figure of James is elsewhere, above the front portal."
        },
        {
          "question": "Where should I start the walk?",
          "answer": "From Largo do Conde de Vila Flor follow the streets to Largo de S. Tiago."
        },
        {
          "question": "What deserves a closer look?",
          "answer": "Find the mounted saint above the doorway between the towers. A station of the cross dated 1722 draws the eye around the side to the route of a procession."
        }
      ]
    },
    "igreja-de-sao-mamede": {
      "observe": [
        "In the nave, distinguish repeating carpet-like tile patterns from the other painted motifs.",
        "Look up to the ribbed vault, painted in 1691."
      ],
      "management": "São Mamede parish uses the church for worship. Interior access depends on the church being open and the parish service schedule.",
      "route": [
        "Walk from the Mouraria quarter towards the signs for Rua das Alcaçarias 1.",
        "View the setting from the square and, when the door is open, follow the nave to see the vault."
      ],
      "photography": "Photograph from permitted spaces and ask before photographing interiors.",
      "access": "Rua das Alcaçarias 1, 7000-138, Évora, Portugal",
      "hours": "View the exterior from public space and check permission before entering.",
      "price": "Viewing from the public street is free.",
      "faq": [
        {
          "question": "Are the tiles and painted vault medieval?",
          "answer": "The foundation is medieval, but the decoration described here belongs to the seventeenth century."
        },
        {
          "question": "Where should I start the walk?",
          "answer": "Walk from the Mouraria quarter towards the signs for Rua das Alcaçarias 1."
        },
        {
          "question": "What deserves a closer look?",
          "answer": "In the nave, distinguish repeating carpet-like tile patterns from the other painted motifs. Look up to the ribbed vault, painted in 1691."
        }
      ]
    },
    "convento-dos-remedios": {
      "observe": [
        "Distinguish the church, cultural spaces and cemetery.",
        "Its position beyond the defences helps explain why fighting reached the convent in 1663."
      ],
      "management": "Évora municipality restored the complex for archaeology services and exhibitions. Eborae Mvsica runs musical activities in the former church.",
      "route": [
        "Leave the walled city at Porta de Alconchel and use the pedestrian crossing towards Avenida de São Sebastião.",
        "Follow the signed convent entrance and check the posted programme for exhibitions or concerts."
      ],
      "photography": "Photograph from permitted spaces and ask before photographing interiors.",
      "access": "Avenida de São Sebastião, Évora, Portugal",
      "hours": "Check with the institution before travelling.",
      "price": "Check admission conditions at the entrance.",
      "faq": [
        {
          "question": "Does the cemetery share a concert entrance?",
          "answer": "Use the entrance indicated by the organiser. The cemetery is a separate space for quiet visits."
        },
        {
          "question": "Where should I start the walk?",
          "answer": "Leave the walled city at Porta de Alconchel and use the pedestrian crossing towards Avenida de São Sebastião."
        },
        {
          "question": "What deserves a closer look?",
          "answer": "Distinguish the church, cultural spaces and cemetery. Its position beyond the defences helps explain why fighting reached the convent in 1663."
        }
      ]
    },
    "cromeleque-dos-almendres": {
      "observe": [
        "Start with the gaps and clusters on the slope before inspecting a single stone.",
        "The isolated Almendres menhir stands at another site roughly 1.3 km northeast of the enclosure."
      ],
      "management": "The municipality supplies visitor information and access notices through its tourism services. Observe conservation signage and property boundaries.",
      "route": [
        "Reach the Guadalupe area and check the rural approach before heading to the start of the authorised walking route.",
        "Follow the marked boundary on foot and return the same way, keeping off private agricultural shortcuts."
      ],
      "photography": "Use a permitted side view to show the slope and the spacing between stones.",
      "access": "Herdade dos Almendres, Nossa Senhora da Tourega, Évora, Portugal",
      "hours": "Check with the institution before travelling.",
      "price": "Check admission conditions at the entrance.",
      "faq": [
        {
          "question": "Is the separate menhir in the centre of the enclosure?",
          "answer": "No. The municipal record places the isolated standing stone northeast of the main group."
        },
        {
          "question": "Where should I start the walk?",
          "answer": "Reach the Guadalupe area and check the rural approach before heading to the start of the authorised walking route."
        },
        {
          "question": "What deserves a closer look?",
          "answer": "Start with the gaps and clusters on the slope before inspecting a single stone. The isolated Almendres menhir stands at another site roughly 1.3 km northeast of the enclosure."
        }
      ]
    }
  },
  "zh": {
    "teatro-garcia-de-resende": {
      "observe": [
        "从池座仰望，一层层包厢围住观众席，看戏的人也进入了别人的视野。",
        "舞台布景师路易吉·马尼尼曾参与绘制大幕。"
      ],
      "management": "剧院由埃武拉戏剧中心 CENDREV 管理。排练、公开参观与演出各有安排，请查剧院节目表。",
      "route": [
        "从吉拉尔多广场沿 Rua Nova 上行，走到剧院前的广场。",
        "沿正立面走到售票处，确认当天的场次或参观活动是否开放观众厅。"
      ],
      "photography": "请在允许的区域取景，拍摄室内前先询问。",
      "access": "Praça Joaquim António de Aguiar, Évora, Portugal",
      "hours": "请向主办方查询场次与开放时间。",
      "price": "按选定场次查询票价。",
      "faq": [
        {
          "question": "售票处开门就能进观众厅吗？",
          "answer": "先问售票员。卖票时观众厅也有可能关闭。"
        },
        {
          "question": "从哪里开始步行？",
          "answer": "从吉拉尔多广场沿 Rua Nova 上行，走到剧院前的广场。"
        },
        {
          "question": "现场有什么值得细看？",
          "answer": "从池座仰望，一层层包厢围住观众席，看戏的人也进入了别人的视野。舞台布景师路易吉·马尼尼曾参与绘制大幕。"
        }
      ]
    },
    "museu-do-relogio": {
      "observe": [
        "把怀表和室内摆钟作比较。",
        "上发条的位置、表盘朝向和机芯外壳，都能提示一件器物原本怎样使用。"
      ],
      "management": "钟表博物馆与钟表匠合作修复藏品，负责展览与参观。查询开放时间时请选择埃武拉分馆。",
      "route": [
        "从吉拉尔多广场转入 Rua de Serpa Pinto，走到6号。",
        "在巴罗卡尔宫寻找埃武拉分馆入口，进馆后按陈列柜顺序步行。"
      ],
      "photography": "请在允许的区域取景，拍摄室内前先询问。",
      "access": "Rua de Serpa Pinto 6, 7000-505, Évora, Portugal",
      "hours": "出发前请查询场馆开放安排。",
      "price": "请在入口核对参观费用和条件。",
      "faq": [
        {
          "question": "塞尔帕与埃武拉共用一处入口吗？",
          "answer": "两馆分属不同城市，预约时请看清分馆名称。"
        },
        {
          "question": "从哪里开始步行？",
          "answer": "从吉拉尔多广场转入 Rua de Serpa Pinto，走到6号。"
        },
        {
          "question": "现场有什么值得细看？",
          "answer": "把怀表和室内摆钟作比较。上发条的位置、表盘朝向和机芯外壳，都能提示一件器物原本怎样使用。"
        }
      ]
    },
    "biblioteca-publica-de-evora": {
      "observe": [
        "看看书架与阅览桌的安排。",
        "许多珍本必须先查目录、再申请调阅，不能在开放书架间直接找到。"
      ],
      "management": "埃武拉公共图书馆隶属葡萄牙国家图书馆。读者服务台负责登记及特藏的受监督调阅。",
      "route": [
        "从罗马神庙穿过 Largo do Conde de Vila Flor 广场，走向图书馆。",
        "在接待处确认普通阅览室、展览及特藏调阅区各自的开放方式。"
      ],
      "photography": "请在允许的区域取景，拍摄室内前先询问。",
      "access": "Largo do Conde de Vila Flor, Évora, Portugal",
      "hours": "出发前请查询场馆开放安排。",
      "price": "请在入口核对参观费用和条件。",
      "faq": [
        {
          "question": "可以自己从架上取下摇篮本翻阅吗？",
          "answer": "须告知工作人员具体书目，出于保护需要可能要申请许可或使用数字副本。"
        },
        {
          "question": "从哪里开始步行？",
          "answer": "从罗马神庙穿过 Largo do Conde de Vila Flor 广场，走向图书馆。"
        },
        {
          "question": "现场有什么值得细看？",
          "answer": "看看书架与阅览桌的安排。许多珍本必须先查目录、再申请调阅，不能在开放书架间直接找到。"
        }
      ]
    },
    "palacio-barahona": {
      "observe": [
        "对照相邻房屋，观察窗户大小与楼层分割。",
        "从广场另一侧能完整看到立面。"
      ],
      "management": "埃武拉上诉法院使用这栋建筑，市政府资料将 Fidelidade 列为业主。司法办事与旅游参观有不同的准入条件。",
      "route": [
        "从吉拉尔多广场沿 Rua da República 下行至141–143号。",
        "走到法院正面相对的位置停留，把入口与台阶留给办事人员。"
      ],
      "photography": "请在允许的区域取景，拍摄室内前先询问。",
      "access": "Rua da República 141–143, Évora, Portugal",
      "hours": "建筑外观可从公共空间欣赏，进入室内请先核实许可。",
      "price": "从公共道路欣赏外观免费。",
      "faq": [
        {
          "question": "看宫殿一定要进法院吗？",
          "answer": "广场上可以看清外立面。若要看室内，需有明确获准的参观安排。"
        },
        {
          "question": "从哪里开始步行？",
          "answer": "从吉拉尔多广场沿 Rua da República 下行至141–143号。"
        },
        {
          "question": "现场有什么值得细看？",
          "answer": "对照相邻房屋，观察窗户大小与楼层分割。从广场另一侧能完整看到立面。"
        }
      ]
    },
    "igreja-e-convento-de-santa-clara": {
      "observe": [
        "在花岗岩门廊上寻找方济各会的标志，再抬头看砖砌的镂空塔身。",
        "轻巧的砖格和厚实的院墙形成鲜明对照。"
      ],
      "management": "旧修院由圣克拉拉基础学校使用。校园实行出入管理，教堂的参观安排与上课时间分开。",
      "route": [
        "从吉拉尔多广场沿 Rua de Serpa Pinto 向西步行至107号。",
        "从人行道观察门廊，只沿公共街道绕看外墙。"
      ],
      "photography": "请在允许的区域取景，拍摄室内前先询问。",
      "access": "Rua de Serpa Pinto 107, 7000-537, Évora, Portugal",
      "hours": "建筑外观可从公共空间欣赏，进入室内请先核实许可。",
      "price": "从公共道路欣赏外观免费。",
      "faq": [
        {
          "question": "回廊能作为街道间的捷径吗？",
          "answer": "请沿公共道路步行，从校外即可看教堂外观。"
        },
        {
          "question": "从哪里开始步行？",
          "answer": "从吉拉尔多广场沿 Rua de Serpa Pinto 向西步行至107号。"
        },
        {
          "question": "现场有什么值得细看？",
          "answer": "在花岗岩门廊上寻找方济各会的标志，再抬头看砖砌的镂空塔身。轻巧的砖格和厚实的院墙形成鲜明对照。"
        }
      ]
    },
    "igreja-do-salvador-do-mundo": {
      "observe": [
        "把今天笔直的街道与留下的中世纪塔楼、小回廊联系起来。",
        "若教堂开放，祭坛正面的彩砖纹样让人联想到印葡织物。"
      ],
      "management": "埃武拉市政府保存建筑资料，并将遗产咨询转介阿连特茹文化部门。要看祭坛彩砖，请先在教堂入口核实开放情况。",
      "route": [
        "从塞尔托里奥广场的市政厅出发，找到救世主教堂。",
        "继续走到 Rua da Olivença 找邮局，借新旧建筑的位置判断修院原来的范围。"
      ],
      "photography": "请在允许的区域取景，拍摄室内前先询问。",
      "access": "Rua do Salvador 2, 7000-509, Évora, Portugal",
      "hours": "建筑外观可从公共空间欣赏，进入室内请先核实许可。",
      "price": "从公共道路欣赏外观免费。",
      "faq": [
        {
          "question": "为什么要绕到邮局？",
          "answer": "街道与邮局占用的是二十世纪拆院后腾出的部分土地。"
        },
        {
          "question": "从哪里开始步行？",
          "answer": "从塞尔托里奥广场的市政厅出发，找到救世主教堂。"
        },
        {
          "question": "现场有什么值得细看？",
          "answer": "把今天笔直的街道与留下的中世纪塔楼、小回廊联系起来。若教堂开放，祭坛正面的彩砖纹样让人联想到印葡织物。"
        }
      ]
    },
    "igreja-de-sao-tiago": {
      "observe": [
        "在两塔之间的门顶寻找骑马的圣雅各像。",
        "侧墙有一处标记1722年的苦路站，把目光从正立面引向当年的游行路线。"
      ],
      "management": "市政府遗产名录记载了这里原有的堂区和皇家教堂职能。礼拜安排和室内摄影许可请在教堂入口查询。",
      "route": [
        "从 Largo do Conde de Vila Flor 走到 Largo de S. Tiago。",
        "后退几步看山花，再沿人行道顺侧墙寻找苦路站。"
      ],
      "photography": "请在允许的区域取景，拍摄室内前先询问。",
      "access": "Largo de S. Tiago, 7000-509, Évora, Portugal",
      "hours": "建筑外观可从公共空间欣赏，进入室内请先核实许可。",
      "price": "从公共道路欣赏外观免费。",
      "faq": [
        {
          "question": "苦路站在哪一面？",
          "answer": "请看侧墙。骑马的雅各像则在正立面门顶。"
        },
        {
          "question": "从哪里开始步行？",
          "answer": "从 Largo do Conde de Vila Flor 走到 Largo de S. Tiago。"
        },
        {
          "question": "现场有什么值得细看？",
          "answer": "在两塔之间的门顶寻找骑马的圣雅各像。侧墙有一处标记1722年的苦路站，把目光从正立面引向当年的游行路线。"
        }
      ]
    },
    "igreja-de-sao-mamede": {
      "observe": [
        "在中殿区分地毯般连续铺陈的彩砖与其他绘画纹样，再抬头观察1691年绘成的肋拱顶。"
      ],
      "management": "圣马梅德堂区在此举行礼拜，堂内参观以开门情况和礼拜安排为准。",
      "route": [
        "从旧摩尔街区沿指向 Rua das Alcaçarias 1 的路标步行。",
        "先从广场看教堂的位置；若已开门，再沿中殿缓步前行观察拱顶。"
      ],
      "photography": "请在允许的区域取景，拍摄室内前先询问。",
      "access": "Rua das Alcaçarias 1, 7000-138, Évora, Portugal",
      "hours": "建筑外观可从公共空间欣赏，进入室内请先核实许可。",
      "price": "从公共道路欣赏外观免费。",
      "faq": [
        {
          "question": "彩砖和拱顶彩绘也是中世纪遗物吗？",
          "answer": "教堂起源于中世纪，所述的装饰则属于十七世纪。"
        },
        {
          "question": "从哪里开始步行？",
          "answer": "从旧摩尔街区沿指向 Rua das Alcaçarias 1 的路标步行。"
        },
        {
          "question": "现场有什么值得细看？",
          "answer": "在中殿区分地毯般连续铺陈的彩砖与其他绘画纹样，再抬头观察1691年绘成的肋拱顶。"
        }
      ]
    },
    "convento-dos-remedios": {
      "observe": [
        "分辨旧教堂、文化活动场地和墓园各自的边界。",
        "站在城墙外回望，更容易理解为什么1663年的战斗会波及这里。"
      ],
      "management": "埃武拉市政府修复建筑，设考古服务和展览空间。Eborae Mvsica 协会在旧教堂开展音乐活动。",
      "route": [
        "由阿尔孔谢尔门出城，走人行横道前往 Avenida de São Sebastião。",
        "沿路标到修院入口，看公告选择展览或音乐会的入场处。"
      ],
      "photography": "请在允许的区域取景，拍摄室内前先询问。",
      "access": "Avenida de São Sebastião, Évora, Portugal",
      "hours": "出发前请查询场馆开放安排。",
      "price": "请在入口核对参观费用和条件。",
      "faq": [
        {
          "question": "看音乐会要经过墓园吗？",
          "answer": "请走主办方标明的入口。墓园是单独的空间，应保持安静。"
        },
        {
          "question": "从哪里开始步行？",
          "answer": "由阿尔孔谢尔门出城，走人行横道前往 Avenida de São Sebastião。"
        },
        {
          "question": "现场有什么值得细看？",
          "answer": "分辨旧教堂、文化活动场地和墓园各自的边界。站在城墙外回望，更容易理解为什么1663年的战斗会波及这里。"
        }
      ]
    },
    "cromeleque-dos-almendres": {
      "observe": [
        "先看坡地上石柱之间的间距和分组，再近看一块石头。",
        "单独的阿尔门德雷斯立石在石阵东北约1.3公里处，是另一处地点。"
      ],
      "management": "市政府旅游服务部门提供遗址资料和通行公告。现场参观按保护标识与土地边界行走。",
      "route": [
        "先到 Guadalupe 一带了解乡间道路的通行情况，再前往获准步道的起点。",
        "沿标出的遗址边界步行，原路返回，避免穿过私人农地抄近路。"
      ],
      "photography": "从允许停留的侧面角度拍下坡度与石柱之间的间距。",
      "access": "Herdade dos Almendres, Nossa Senhora da Tourega, Évora, Portugal",
      "hours": "出发前请查询场馆开放安排。",
      "price": "请在入口核对参观费用和条件。",
      "faq": [
        {
          "question": "单独的立石就在石阵中央吗？",
          "answer": "市政府记录将东北方向的独立立石与石阵明确分开。"
        },
        {
          "question": "从哪里开始步行？",
          "answer": "先到 Guadalupe 一带了解乡间道路的通行情况，再前往获准步道的起点。"
        },
        {
          "question": "现场有什么值得细看？",
          "answer": "先看坡地上石柱之间的间距和分组，再近看一块石头。单独的阿尔门德雷斯立石在石阵东北约1.3公里处，是另一处地点。"
        }
      ]
    }
  },
  "mwl": {
    "teatro-garcia-de-resende": {
      "observe": [
        "De la plateia, ls camarotes puonen l público drento de l espetáculo.",
        "L cenógrafo Luigi Manini ajudou a pintar l pano de l palco."
      ],
      "management": "L Centro Dramático de Évora (CENDREV) gere l teatro. Cunsulte l programa para distinguir las besitas de ls ensaios i de las representaçones.",
      "route": [
        "Saia de la Praça do Giraldo i suba pula Rua Nova até la praça de l teatro.",
        "Siga la fachada até la bilheteira i pregunte se la besita dá acésso a la sala."
      ],
      "photography": "Faga fotografies ne ls spácios permitidos i pregunte antes de fotografar drento.",
      "access": "Praça Joaquim António de Aguiar, Évora, Portugal",
      "hours": "Cumpare l horário de la sesón cul organizador.",
      "price": "Pergunte al organizador l preço de la sesón scolhida.",
      "faq": [
        {
          "question": "Bilheteira abierta quier dezir sala abierta?",
          "answer": "Pregunte na bilheteira. Puoden bender bilhetes cun l auditório cerrado."
        },
        {
          "question": "Adonde ampeço la caminhada?",
          "answer": "Saia de la Praça do Giraldo i suba pula Rua Nova até la praça de l teatro."
        },
        {
          "question": "Qué bale la pena mirar cun vagar?",
          "answer": "De la plateia, ls camarotes puonen l público drento de l espetáculo. L cenógrafo Luigi Manini ajudou a pintar l pano de l palco."
        }
      ]
    },
    "museu-do-relogio": {
      "observe": [
        "Compare un relógio de bolso cun outro d'ua sala.",
        "Mire adonde se dá cuorda, la posiçon de l mostrador i la caixa que guarda l mecanismo."
      ],
      "management": "L Museu do Relógio cuida de la coleçon i de l restauro cul auxílio de relojeiros. Cumpare l horário de l polo de Ébora cun l de Serpa.",
      "route": [
        "De la Praça do Giraldo antre na Rua de Serpa Pinto i pare ne l número 6.",
        "Procure la antrada ne l Palácio do Barrocal i siga las bitrinas de l polo de Ébora."
      ],
      "photography": "Faga fotografies ne ls spácios permitidos i pregunte antes de fotografar drento.",
      "access": "Rua de Serpa Pinto 6, 7000-505, Évora, Portugal",
      "hours": "Cunsulte la anstituiçon antes de salir.",
      "price": "Cumpare las cundiçones de la besita a la antrada.",
      "faq": [
        {
          "question": "Serpa i Ébora ténen la mesma antrada?",
          "answer": "Son dous lhugares apartados. Mire l polo screbido na reserba antes de biajar."
        },
        {
          "question": "Adonde ampeço la caminhada?",
          "answer": "De la Praça do Giraldo antre na Rua de Serpa Pinto i pare ne l número 6."
        },
        {
          "question": "Qué bale la pena mirar cun vagar?",
          "answer": "Compare un relógio de bolso cun outro d'ua sala. Mire adonde se dá cuorda, la posiçon de l mostrador i la caixa que guarda l mecanismo."
        }
      ]
    },
    "biblioteca-publica-de-evora": {
      "observe": [
        "Mire las mesas de lheitura i las stantes.",
        "Muitos documentos pídense pul catálogo i nun stan amostra ne l corredor."
      ],
      "management": "La Biblioteca Pública de Ébora fai parte de la Biblioteca Nacional de Portugal. L serbício de lheitura orienta l registro i la cunsulta de ls fondos antigos.",
      "route": [
        "De l Templo Romano atravesse l Largo do Conde de Vila Flor até la biblioteca.",
        "Na receçon pergunte polas salas de lheitura, las sposiçones i la cunsulta de reservados."
      ],
      "photography": "Faga fotografies ne ls spácios permitidos i pregunte antes de fotografar drento.",
      "access": "Largo do Conde de Vila Flor, Évora, Portugal",
      "hours": "Cunsulte la anstituiçon antes de salir.",
      "price": "Cumpare las cundiçones de la besita a la antrada.",
      "faq": [
        {
          "question": "Puodo folhear un lhibro antigo de la stante?",
          "answer": "Pregunte polas cundiçones de l eisemplar. La cunserbaçon puode pedir ua autorizaçon ó ua cópia digital."
        },
        {
          "question": "Adonde ampeço la caminhada?",
          "answer": "De l Templo Romano atravesse l Largo do Conde de Vila Flor até la biblioteca."
        },
        {
          "question": "Qué bale la pena mirar cun vagar?",
          "answer": "Mire las mesas de lheitura i las stantes. Muitos documentos pídense pul catálogo i nun stan amostra ne l corredor."
        }
      ]
    },
    "palacio-barahona": {
      "observe": [
        "Cumpare las bentanas i ls pisos culs de las casas bezinas.",
        "De l outro lhado de l largo puode ber la fachada antreira."
      ],
      "management": "L Tribunal da Relação de Évora oucupa l palácio. L munecípio indica la Fidelidade cumo propietária. La antrada pa assuntos de justiça ten regras próprias.",
      "route": [
        "De la Praça do Giraldo baixe pula Rua da República até ls números 141–143.",
        "Pare na frente de l tribunal sin tapar scadas nin puortas."
      ],
      "photography": "Faga fotografies ne ls spácios permitidos i pregunte antes de fotografar drento.",
      "access": "Rua da República 141–143, Évora, Portugal",
      "hours": "Mire l sterior de l spácio público i cumpare la permisón antes de antrar.",
      "price": "Ber de la rue pública ye grátis.",
      "faq": [
        {
          "question": "Ye preciso antrar ne l tribunal pa ber l palácio?",
          "answer": "La fachada bé-se de l largo. Cunte cul antrior solo nuna besita autorizada."
        },
        {
          "question": "Adonde ampeço la caminhada?",
          "answer": "De la Praça do Giraldo baixe pula Rua da República até ls números 141–143."
        },
        {
          "question": "Qué bale la pena mirar cun vagar?",
          "answer": "Cumpare las bentanas i ls pisos culs de las casas bezinas. De l outro lhado de l largo puode ber la fachada antreira."
        }
      ]
    },
    "igreja-e-convento-de-santa-clara": {
      "observe": [
        "Procure ls sinais franciscanos nos portales de granito i las torres de ladriello furado.",
        "La rede abierta fai cuntraste cul muro de la clausura."
      ],
      "management": "La Escola Básica de Santa Clara oucupa l antigo cumbento i controla l recinto scolar. L acésso a la eigreija ye apartado de las aulas.",
      "route": [
        "De la Praça do Giraldo ande pula Rua de Serpa Pinto até l número 107.",
        "Mire ls portales de l passeio i ande solo pul perímetro público."
      ],
      "photography": "Faga fotografies ne ls spácios permitidos i pregunte antes de fotografar drento.",
      "access": "Rua de Serpa Pinto 107, 7000-537, Évora, Portugal",
      "hours": "Mire l sterior de l spácio público i cumpare la permisón antes de antrar.",
      "price": "Ber de la rue pública ye grátis.",
      "faq": [
        {
          "question": "L claustro ye un atalho público?",
          "answer": "Fique nas rues públicas. Puode ber la eigreija sin atravessar la scuola."
        },
        {
          "question": "Adonde ampeço la caminhada?",
          "answer": "De la Praça do Giraldo ande pula Rua de Serpa Pinto até l número 107."
        },
        {
          "question": "Qué bale la pena mirar cun vagar?",
          "answer": "Procure ls sinais franciscanos nos portales de granito i las torres de ladriello furado. La rede abierta fai cuntraste cul muro de la clausura."
        }
      ]
    },
    "igreja-do-salvador-do-mundo": {
      "observe": [
        "Cumpare la rue moderna cula torre medieval i l pequeinho claustro.",
        "Drento, se la puorta stá abierta, ls azulejos de ls altares lhembran panos indo-portugueses."
      ],
      "management": "La Câmara documenta l cunjunto i remete las preguntas patrimoniales als serbícios culturales de l Alentejo. Pregunte a la puorta antes de cuntar cula besita antrior.",
      "route": [
        "Saia de ls Paços do Concelho na Praça do Sertório i procure la eigreija de l Salbador.",
        "Ande até la Rua da Olivença i procure ls correios para ber l spácio que l cumbento perdéu."
      ],
      "photography": "Faga fotografies ne ls spácios permitidos i pregunte antes de fotografar drento.",
      "access": "Rua do Salvador 2, 7000-509, Évora, Portugal",
      "hours": "Mire l sterior de l spácio público i cumpare la permisón antes de antrar.",
      "price": "Ber de la rue pública ye grátis.",
      "faq": [
        {
          "question": "Para que passar polos correios?",
          "answer": "La rue nuoba i ls correios oucupórun parte de l antiguo cumbento apuis de las demoliçones de l seclo XX."
        },
        {
          "question": "Adonde ampeço la caminhada?",
          "answer": "Saia de ls Paços do Concelho na Praça do Sertório i procure la eigreija de l Salbador."
        },
        {
          "question": "Qué bale la pena mirar cun vagar?",
          "answer": "Cumpare la rue moderna cula torre medieval i l pequeinho claustro. Drento, se la puorta stá abierta, ls azulejos de ls altares lhembran panos indo-portugueses."
        }
      ]
    },
    "igreja-de-sao-tiago": {
      "observe": [
        "Procure Santiago a cabalho antre las torres, por riba de la puorta.",
        "Na parede de l lhado, ua staçon de la Via Sacra de 1722 lembra l camino de la perciçon."
      ],
      "management": "L imbentairo municipal registra l antigo papel de paróquia i colegiada. La eigreija organiza l culto i la permisón pa fotografar drento.",
      "route": [
        "De l Largo do Conde de Vila Flor siga até l Largo de S. Tiago.",
        "Recue pa ber l fronton i siga la parede lateral pul passeio até la staçon de la Via Sacra."
      ],
      "photography": "Faga fotografies ne ls spácios permitidos i pregunte antes de fotografar drento.",
      "access": "Largo de S. Tiago, 7000-509, Évora, Portugal",
      "hours": "Mire l sterior de l spácio público i cumpare la permisón antes de antrar.",
      "price": "Ber de la rue pública ye grátis.",
      "faq": [
        {
          "question": "Adonde queda la staçon de la Via Sacra?",
          "answer": "Na parede de l lhado. La figura a cabalho stá an riba de l portal principal."
        },
        {
          "question": "Adonde ampeço la caminhada?",
          "answer": "De l Largo do Conde de Vila Flor siga até l Largo de S. Tiago."
        },
        {
          "question": "Qué bale la pena mirar cun vagar?",
          "answer": "Procure Santiago a cabalho antre las torres, por riba de la puorta. Na parede de l lhado, ua staçon de la Via Sacra de 1722 lembra l camino de la perciçon."
        }
      ]
    },
    "igreja-de-sao-mamede": {
      "observe": [
        "Na nave destinga ls padrões repetidos de ls azulejos de tapete de las outras figuras.",
        "Lhebante ls uolhos pa la abóbada cun nerbios, pintada an 1691."
      ],
      "management": "La paróquia de São Mamede usa la eigreija pa l culto. L acésso drento depende de la abertura i de las celebraçones.",
      "route": [
        "Saia de la Mouraria i siga las placas pa l Rua das Alcaçarias 1.",
        "Mire l templo de l largo i, se la puorta stá abierta, ande pula nave pa ber la abóbada."
      ],
      "photography": "Faga fotografies ne ls spácios permitidos i pregunte antes de fotografar drento.",
      "access": "Rua das Alcaçarias 1, 7000-138, Évora, Portugal",
      "hours": "Mire l sterior de l spácio público i cumpare la permisón antes de antrar.",
      "price": "Ber de la rue pública ye grátis.",
      "faq": [
        {
          "question": "Ls azulejos i la abóbada son medievales?",
          "answer": "La fundaçon ye medieval, mas la decoraçon descrita ye de l seclo XVII."
        },
        {
          "question": "Adonde ampeço la caminhada?",
          "answer": "Saia de la Mouraria i siga las placas pa l Rua das Alcaçarias 1."
        },
        {
          "question": "Qué bale la pena mirar cun vagar?",
          "answer": "Na nave destinga ls padrões repetidos de ls azulejos de tapete de las outras figuras. Lhebante ls uolhos pa la abóbada cun nerbios, pintada an 1691."
        }
      ]
    },
    "convento-dos-remedios": {
      "observe": [
        "Destinga la eigreija, ls spácios culturales i l cemitério.",
        "La posiçon fuora de la defesa ajuda a antender ls combates de 1663."
      ],
      "management": "La Câmara Municipal recuperou l cunjunto para l arqueologie i las sposiçones. L grupo Eborae Mvsica trabalha na antiga eigreija.",
      "route": [
        "Saia pula Porta de Alconchel i atravesse na passadeira para la Avenida de São Sebastião.",
        "Siga pa la antrada assinalada de l cumbento i mire l programa de sposiçones i cunciertos."
      ],
      "photography": "Faga fotografies ne ls spácios permitidos i pregunte antes de fotografar drento.",
      "access": "Avenida de São Sebastião, Évora, Portugal",
      "hours": "Cunsulte la anstituiçon antes de salir.",
      "price": "Cumpare las cundiçones de la besita a la antrada.",
      "faq": [
        {
          "question": "L cuncierto i l cemitério ténen l mesmo camino?",
          "answer": "Siga la antrada que indica l organizador. L cemitério ye un spácio apartado i silencioso."
        },
        {
          "question": "Adonde ampeço la caminhada?",
          "answer": "Saia pula Porta de Alconchel i atravesse na passadeira para la Avenida de São Sebastião."
        },
        {
          "question": "Qué bale la pena mirar cun vagar?",
          "answer": "Destinga la eigreija, ls spácios culturales i l cemitério. La posiçon fuora de la defesa ajuda a antender ls combates de 1663."
        }
      ]
    },
    "cromeleque-dos-almendres": {
      "observe": [
        "Mire purmeiro ls grupos i ls spácios antre las piedras.",
        "L menir solico de ls Almendres queda noutro lhugar, a cerca de 1,3 km pa nordeste."
      ],
      "management": "L munecípio dá anformaçon i abisos de acésso polos serbícios de turismo. Respeite las placas de cunserbaçon i ls limites de las tierras.",
      "route": [
        "Chegue a la zona de Guadalupe i cumpare l acésso rural antes de seguir pa l ampeço de l camino autorizado.",
        "Ande a pie pul limite marcado i buolte pul mesmo camino, sin cortar por tierras particulares."
      ],
      "photography": "Scuolha ua bista de l lhado permitido pa mostrar la ancosta i ls spácios antre las piedras.",
      "access": "Herdade dos Almendres, Nossa Senhora da Tourega, Évora, Portugal",
      "hours": "Cunsulte la anstituiçon antes de salir.",
      "price": "Cumpare las cundiçones de la besita a la antrada.",
      "faq": [
        {
          "question": "L menir solico queda ne l meio de l recinto?",
          "answer": "Nó. La ficha municipal puone l menir apartado pa nordeste de l grupo de piedras."
        },
        {
          "question": "Adonde ampeço la caminhada?",
          "answer": "Chegue a la zona de Guadalupe i cumpare l acésso rural antes de seguir pa l ampeço de l camino autorizado."
        },
        {
          "question": "Qué bale la pena mirar cun vagar?",
          "answer": "Mire purmeiro ls grupos i ls spácios antre las piedras. L menir solico de ls Almendres queda noutro lhugar, a cerca de 1,3 km pa nordeste."
        }
      ]
    }
  }
};

export const heritageDeepTranslations: Record<Language, Record<string, DeepFields>> = Object.fromEntries(
  (['en', 'zh', 'mwl'] as const).map(locale => [locale, {...additionalDetails[locale], ...Object.fromEntries(
    Object.entries(details[locale]).map(([slug, entry]) => {
      const basic = heritageTranslations[locale][slug];
      const faq = locale === 'zh'
        ? [{ question: `${basic.name}适合安排在步行行程中吗？`, answer: `${basic.visit} ${entry.access}` }, { question: '参观前应该确认哪些信息？', answer: `${entry.hours} ${entry.price}` }]
        : locale === 'en'
          ? [{ question: `Can I include ${basic.name} on a walking itinerary?`, answer: `${basic.visit} ${entry.access}` }, { question: 'What should I verify before visiting?', answer: `${entry.hours} ${entry.price}` }]
          : [{ question: `Puodo besitar ${basic.name} nun percurso a pie?`, answer: `${basic.visit} ${entry.access}` }, { question: 'Qué debo cumprobar antes de la besita?', answer: `${entry.hours} ${entry.price}` }];
      const subject = locale === 'zh' ? '现场值得留意哪些细节？' : locale === 'en' ? 'Which details should I look for on site?' : 'Qué detalhes debo mirar ne l lhugar?';
      faq.push({ question: subject, answer: entry.observe.join(locale === 'zh' ? '；' : ' · ') });
      return [slug, { ...entry, faq }];
    }),
  )}]),
) as unknown as Record<Language, Record<string, DeepFields>>;
