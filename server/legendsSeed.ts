import type { LegendLocaleContent } from '../src/types.ts';

export interface LegendSeedRecord {
  id: string;
  slug: string;
  photoUrl: string;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
  translations: {
    mr: LegendLocaleContent;
    hi: LegendLocaleContent;
    en: LegendLocaleContent;
  };
}

export const INITIAL_LEGENDS_SEED: LegendSeedRecord[] = [
  {
    id: 'legend-sharad-pawar',
    slug: 'shri-sharadchandra-pawar-saheb',
    photoUrl: '/assets/aistudio/Screenshot_from_2026-11-22_18-36-23_e2f915fe.png',
    isFeatured: true,
    isPublished: true,
    sortOrder: 1,
    translations: {
      mr: {
        name: 'आदरणीय श्री. शरदचंद्रजी पवार साहेब',
        title: 'भारतीय कृषी क्षेत्रातील ज्येष्ठ नेते व मार्गदर्शक',
        eraOrLifespan: 'जन्म: १२ डिसेंबर १९४० · महाराष्ट्र व भारत',
        shortIntro:
          'महाराष्ट्र व भारताच्या कृषी विकास, सहकार चळवळ, सिंचन, फलोत्पादन आणि शेतकरी कल्याण धोरणांमध्ये अनेक दशके योगदान देणारे ज्येष्ठ लोकनेते व माजी केंद्रीय कृषी मंत्री.',
        fullBackground:
          'आदरणीय श्री. शरदचंद्रजी पवार साहेब यांचा जन्म १२ डिसेंबर १९४० रोजी पुणे जिल्ह्यातील बारामती येथे झाला. पाच दशकांहून अधिक काळ ते महाराष्ट्र आणि भारताच्या सार्वजनिक जीवनात सक्रिय राहिले आहेत. महाराष्ट्राचे चार वेळा मुख्यमंत्री, केंद्रीय संरक्षण मंत्री, लोकसभा व राज्यसभेचे सदस्य आणि २००४ ते २०१४ या काळात भारताचे केंद्रीय कृषी व शेतकरी कल्याण मंत्री म्हणून त्यांनी कार्य केले आहे.',
        educationAndCareer:
          'त्यांनी पुणे येथील बृहन्महाराष्ट्र कॉलेज ऑफ कॉमर्स (BMCC) मधून शिक्षण घेतले. १९६७ मध्ये बारामती विधानसभा मतदारसंघातून ते प्रथम निवडून आले. पुढे त्यांनी महाराष्ट्राचे मुख्यमंत्री म्हणून उद्योग, कृषी प्रक्रिया, फलोत्पादन व सहकाराला चालना दिली. २००४ ते २०१४ या दहा वर्षांच्या कार्यकाळात त्यांनी केंद्रीय कृषी, अन्न व सार्वजनिक वितरण मंत्रालयाची जबाबदारी सांभाळली. सार्वजनिक सेवेतील योगदानाबद्दल त्यांना २०१७ मध्ये पद्मविभूषण पुरस्काराने सन्मानित करण्यात आले.',
        majorAchievements: [
          '२००४ ते २०१४ या काळात केंद्रीय कृषी व शेतकरी कल्याण मंत्री म्हणून दीर्घकाळ धोरणात्मक कार्य.',
          'महाराष्ट्रात फलोत्पादन (Horticulture), कृषी प्रक्रिया उद्योग व दुग्ध व्यवसाय विकासाला संस्थात्मक गती.',
          'राष्ट्रीय अन्न सुरक्षा अभियान (NFSM) व राष्ट्रीय कृषी विकास योजना (RKVY) सारख्या राष्ट्रीय उपक्रमांच्या अंमलबजावणीत धोरणात्मक भूमिका.',
          '२०१७ मध्ये भारत सरकारतर्फे पद्मविभूषण नागरी सन्मान प्राप्त.',
        ],
        agricultureContributions: [
          'अन्नधान्य उत्पादन वाढ, पीक विविधता, फळे-भाजीपाला लागवड आणि कृषी निर्यातीस प्रोत्साहन.',
          'कृषी विज्ञान केंद्र (KVK) बारामती आणि आधुनिक शेती तंत्रज्ञान, ठिबक सिंचन व हरितगृह शेती प्रसारास पाठबळ.',
          'कडधान्य, तेलबिया व ऊस उत्पादक शेतकऱ्यांच्या समस्यांवर राष्ट्रीय स्तरावर धोरणात्मक चर्चा.',
          'कृषी संशोधन, किमान आधारभूत किंमत (MSP) व शेतमाल पणन सुधारणा विषयक उपक्रमांना चालना.',
        ],
        ruralDevelopmentContributions: [
          'महाराष्ट्रातील सहकारी साखर कारखाने, सहकारी बँका आणि दुग्ध सहकारी संस्थांचे जाळे बळकट करण्यात महत्त्वाचे योगदान.',
          'ग्रामीण भागात सिंचन प्रकल्प, पाणलोट विकास, कृषी शिक्षण व ग्रामीण रोजगार निर्मितीस पाठिंबा.',
          'ग्रामीण युवा व शेतकऱ्यांसाठी कृषी-आधारित व्यवसाय आणि प्रक्रिया उद्योगांची उभारणी.',
        ],
        schemesAndInitiatives: [
          'कृषी कर्जमाफी व कर्ज सवलत योजना (२००८): २००८–०९ च्या केंद्रीय अर्थसंकल्पात केंद्र सरकारने ही योजना जाहीर केली, त्या वेळी आदरणीय श्री. शरदचंद्रजी पवार साहेब केंद्रीय कृषी मंत्री होते. या योजनेद्वारे संस्थात्मक कृषी कर्जाचा बोजा असलेल्या पात्र अल्प व अत्यल्प भूधारक तसेच इतर शेतकऱ्यांना दिलासा देण्यात आला.',
          'राष्ट्रीय कृषी विकास योजना (RKVY, २००७): राज्यांना त्यांच्या स्थानिक गरजेनुसार कृषी गुंतवणूक वाढविण्यासाठी केंद्र सरकारचा उपक्रम.',
          'राष्ट्रीय अन्न सुरक्षा अभियान (NFSM, २००७): तांदूळ, गहू व कडधान्य उत्पादकता वाढवून अन्न सुरक्षा बळकट करण्यासाठीचा राष्ट्रीय कार्यक्रम.',
          'राष्ट्रीय फलोत्पादन अभियान (NHM): फळे, भाजीपाला, मसाले व फूल शेतीच्या आधुनिक विकासासाठी प्रोत्साहन.',
        ],
        timeline: [
          {
            year: '१९६७',
            title: 'सार्वजनिक जीवनाची सुरुवात',
            description: 'बारामती विधानसभा मतदारसंघातून प्रथम आमदार म्हणून निवडून आले.',
          },
          {
            year: '१९७८',
            title: 'महाराष्ट्राचे मुख्यमंत्री',
            description: 'पहिल्यांदा महाराष्ट्राचे मुख्यमंत्री म्हणून जबाबदारी स्वीकारली; पुढे १९८८ व १९९३ मध्येही मुख्यमंत्रीपद सांभाळले.',
          },
          {
            year: '१९९१–१९९३',
            title: 'केंद्रीय संरक्षण मंत्री',
            description: 'भारताचे संरक्षण मंत्री म्हणून कार्य आणि राज्याच्या कृषी-सहकार क्षेत्राशी सातत्यपूर्ण जोड.',
          },
          {
            year: '२००४–२०१४',
            title: 'केंद्रीय कृषी व शेतकरी कल्याण मंत्री',
            description: 'दहा वर्षे देशाच्या कृषी, अन्न व सहकार धोरणांचे नेतृत्व; २००८–०९ च्या केंद्रीय अर्थसंकल्पातील कृषी कर्जमाफी योजनेच्या काळात कृषी मंत्रालयाचे कार्य.',
          },
          {
            year: '२०१७',
            title: 'पद्मविभूषण सन्मान',
            description: 'सार्वजनिक सेवा आणि राष्ट्रनिर्माणातील दीर्घ योगदानाबद्दल भारत सरकारचा पद्मविभूषण पुरस्कार.',
          },
        ],
        legacyAndLessons:
          'धोरणात्मक दूरदृष्टी, सहकार चळवळीचा पाया आणि आधुनिक तंत्रज्ञानाचा शेतीशी मेळ घातल्यास ग्रामीण अर्थव्यवस्था कशी सक्षम होऊ शकते, याचे आदरणीय श्री. शरदचंद्रजी पवार साहेब यांचे कार्य हे महत्त्वाचे उदाहरण आहे.',
        sources: [
          'कृषी व शेतकरी कल्याण मंत्रालय, भारत सरकार (Ministry of Agriculture & Farmers Welfare)',
          'केंद्रीय अर्थसंकल्प २००८–०९ दस्तऐवज व पत्र सूचना कार्यालय (PIB)',
          'लोकसभा व राज्यसभा अधिकृत सदस्य चरित्र नोंदी (Parliament of India)',
        ],
      },
      hi: {
        name: 'आदरणीय श्री शरदचंद्र पवार साहब',
        title: 'भारतीय कृषि एवं सहकारिता क्षेत्र के वरिष्ठ नेता व मार्गदर्शक',
        eraOrLifespan: 'जन्म: 12 दिसंबर 1940 · महाराष्ट्र एवं भारत',
        shortIntro:
          'महाराष्ट्र और भारत के कृषि विकास, सहकारिता आंदोलन, सिंचाई, बागवानी और किसान कल्याण नीतियों में अनेक दशकों तक योगदान देने वाले वरिष्ठ जननेता एवं पूर्व केंद्रीय कृषि मंत्री।',
        fullBackground:
          'आदरणीय श्री शरदचंद्र पवार साहब का जन्म 12 दिसंबर 1940 को पुणे जिले के बारामती में हुआ। पांच दशकों से अधिक समय से वे महाराष्ट्र और भारत के सार्वजनिक जीवन में सक्रिय रहे हैं। उन्होंने चार बार महाराष्ट्र के मुख्यमंत्री, केंद्रीय रक्षा मंत्री, लोकसभा व राज्यसभा सांसद तथा 2004 से 2014 तक भारत के केंद्रीय कृषि एवं किसान कल्याण मंत्री के रूप में सेवाएं दी हैं।',
        educationAndCareer:
          'उन्होंने पुणे के बृहन्महाराष्ट्र कॉलेज ऑफ कॉमर्स (BMCC) से शिक्षा प्राप्त की। 1967 में वे पहली बार बारामती से विधानसभा सदस्य चुने गए। महाराष्ट्र के मुख्यमंत्री के रूप में उन्होंने कृषि प्रसंस्करण, बागवानी और सहकारिता को बढ़ावा दिया। 2004 से 2014 तक केंद्रीय कृषि, खाद्य एवं सार्वजनिक वितरण मंत्री के रूप में कार्य किया। 2017 में उन्हें पद्म विभूषण से सम्मानित किया गया।',
        majorAchievements: [
          '2004 से 2014 तक केंद्रीय कृषि एवं किसान कल्याण मंत्री के रूप में दीर्घकालिक नीतिगत नेतृत्व।',
          'महाराष्ट्र में बागवानी (Horticulture), कृषि प्रसंस्करण और सहकारी डेयरी-चीनी क्षेत्र का सशक्त विस्तार।',
          'राष्ट्रीय खाद्य सुरक्षा मिशन (NFSM) और राष्ट्रीय कृषि विकास योजना (RKVY) जैसी राष्ट्रीय पहलों में महत्वपूर्ण नीतिगत भूमिका।',
          '2017 में भारत सरकार द्वारा पद्म विभूषण से सम्मानित।',
        ],
        agricultureContributions: [
          'खाद्यान्न उत्पादन, फसल विविधीकरण, फल-सब्जी उत्पादन और कृषि निर्यात को प्रोत्साहन।',
          'कृषि विज्ञान केंद्र (KVK) बारामती तथा आधुनिक सिंचाई व ग्रीनहाउस कृषि पद्धतियों को सहयोग।',
          'दलहन, तिलहन, गन्ना और कपास उत्पादक किसानों की नीतिगत समस्याओं पर राष्ट्रीय स्तर पर पहल।',
          'कृषि अनुसंधान, न्यूनतम समर्थन मूल्य (MSP) चर्चा और कृषि विपणन सुधारों को गति।',
        ],
        ruralDevelopmentContributions: [
          'महाराष्ट्र की सहकारी चीनी मिलों, सहकारी बैंकों और दुग्ध सहकारी समितियों को मजबूत करने में निरंतर योगदान।',
          'ग्रामीण सिंचाई परियोजनाओं, जल संरक्षण, कृषि शिक्षा और ग्रामीण आजीविका के अवसरों को प्रोत्साहन।',
          'ग्रामीण युवाओं और किसानों को कृषि-आधारित उद्यमों से जोड़ने में अग्रणी भूमिका।',
        ],
        schemesAndInitiatives: [
          'कृषि ऋण माफी एवं ऋण राहत योजना (2008): यह योजना केंद्र सरकार द्वारा 2008–09 के केंद्रीय बजट में घोषित की गई थी, उस समय आदरणीय श्री शरदचंद्र पवार साहब केंद्रीय कृषि मंत्री थे। इस योजना का उद्देश्य संस्थागत कृषि ऋण से प्रभावित पात्र लघु, सीमांत एवं अन्य किसानों को राहत प्रदान करना था।',
          'राष्ट्रीय कृषि विकास योजना (RKVY, 2007): राज्यों को स्थानीय कृषि आवश्यकताओं के अनुसार निवेश बढ़ाने हेतु केंद्र सरकार की पहल।',
          'राष्ट्रीय खाद्य सुरक्षा मिशन (NFSM, 2007): धान, गेहूं और दलहन की उत्पादकता बढ़ाने का राष्ट्रीय कार्यक्रम।',
          'राष्ट्रीय बागवानी मिशन (NHM): फल, सब्जी और मसाला फसलों के आधुनिक विकास हेतु सहायता।',
        ],
        timeline: [
          {
            year: '1967',
            title: 'विधायी जीवन की शुरुआत',
            description: 'बारामती विधानसभा क्षेत्र से पहली बार विधायक निर्वाचित।',
          },
          {
            year: '1978',
            title: 'महाराष्ट्र के मुख्यमंत्री',
            description: 'पहली बार महाराष्ट्र के मुख्यमंत्री बने; बाद में 1988 और 1993 में भी मुख्यमंत्री का दायित्व संभाला।',
          },
          {
            year: '1991–1993',
            title: 'केंद्रीय रक्षा मंत्री',
            description: 'भारत के रक्षा मंत्री के रूप में कार्य और ग्रामीण-सहकारी विकास के प्रति निरंतर प्रतिबद्धता।',
          },
          {
            year: '2004–2014',
            title: 'केंद्रीय कृषि एवं किसान कल्याण मंत्री',
            description: 'दस वर्षों तक देश की कृषि एवं खाद्य नीतियों का संचालन; 2008–09 केंद्रीय बजट की कृषि ऋण राहत योजना के समय कृषि मंत्रालय का नेतृत्व।',
          },
          {
            year: '2017',
            title: 'पद्म विभूषण सम्मान',
            description: 'सार्वजनिक जीवन में दीर्घ सेवा के लिए भारत सरकार द्वारा पद्म विभूषण से अलंकृत।',
          },
        ],
        legacyAndLessons:
          'सहकारिता की शक्ति, नीतिगत संवाद और आधुनिक कृषि विज्ञान को ग्रामीण भारत की आजीविका से जोड़ने की दृष्टि भावी पीढ़ियों के लिए प्रेरणास्रोत है।',
        sources: [
          'कृषि एवं किसान कल्याण मंत्रालय, भारत सरकार (Ministry of Agriculture & Farmers Welfare)',
          'केंद्रीय बजट 2008–09 दस्तावेज़ एवं पत्र सूचना कार्यालय (PIB)',
          'भारतीय संसद (लोकसभा एवं राज्यसभा) आधिकारिक सदस्य परिचय',
        ],
      },
      en: {
        name: 'Shri Sharadchandra Pawar Saheb',
        title: 'Senior Leader and Contributor to Indian Agriculture',
        eraOrLifespan: 'Born 12 December 1940 · Maharashtra & India',
        shortIntro:
          'Senior public leader and former Union Minister of Agriculture & Farmers Welfare whose decades-long public service shaped cooperative institutions, horticulture, irrigation, and national farm policy.',
        fullBackground:
          'Shri Sharadchandra Pawar Saheb was born on 12 December 1940 in Baramati, Pune district, Maharashtra. Over more than five decades in public life, he served four terms as Chief Minister of Maharashtra, Union Defence Minister, Member of both the Lok Sabha and Rajya Sabha, and Union Minister of Agriculture and Farmers Welfare from 2004 to 2014.',
        educationAndCareer:
          'Educated at Brihan Maharashtra College of Commerce (BMCC), Pune, he entered the Maharashtra Legislative Assembly from Baramati in 1967. Across his terms as Chief Minister, he encouraged agro-processing, horticulture, and cooperative enterprise. From 2004 to 2014, he headed the Union Ministry of Agriculture, Consumer Affairs, Food and Public Distribution. He was conferred the Padma Vibhushan in 2017.',
        majorAchievements: [
          'Ten-year tenure (2004–2014) as Union Minister of Agriculture and Farmers Welfare during a pivotal expansion in Indian foodgrain and horticultural output.',
          'Institutional strengthening of horticulture, drip irrigation, agro-processing, and cooperative sugar and dairy sectors in Maharashtra.',
          'Policy leadership during the launch of flagship central agricultural programmes including the National Food Security Mission and Rashtriya Krishi Vikas Yojana.',
          'Awarded the Padma Vibhushan in 2017 for distinguished public service.',
        ],
        agricultureContributions: [
          'Promoted crop diversification, pulses and oilseed productivity, horticulture expansion, and agricultural exports.',
          'Supported modern agricultural extension through Krishi Vigyan Kendra (KVK) Baramati, protected cultivation, and water-efficient farming.',
          'Led national-level policy discussions on Minimum Support Price (MSP) mechanisms, farm credit access, and market reforms.',
          'Strengthened research-to-field linkages between ICAR institutions, state agricultural universities, and farmer groups.',
        ],
        ruralDevelopmentContributions: [
          'Deepened Maharashtra’s cooperative movement across cooperative sugar factories, district cooperative banks, and dairy societies.',
          'Backed irrigation projects, watershed development, rural education trusts, and agro-based rural employment.',
          'Encouraged value-addition and cooperative processing so farmers could capture greater value beyond primary harvests.',
        ],
        schemesAndInitiatives: [
          'Agricultural Debt Waiver and Debt Relief Scheme (2008): Announced by the Union Government in the 2008–09 Union Budget while Shri Sharadchandra Pawar Saheb served as Union Agriculture Minister, providing institutional loan waiver and one-time settlement relief to eligible small, marginal, and other farmers.',
          'Rashtriya Krishi Vikas Yojana (RKVY, 2007): Union Government initiative encouraging states to increase public investment in agriculture tailored to local needs.',
          'National Food Security Mission (NFSM, 2007): Central mission aimed at boosting rice, wheat, and pulse production to reinforce national food security.',
          'National Horticulture Mission (NHM): Focused support for orchards, vegetables, spices, and post-harvest infrastructure.',
        ],
        timeline: [
          {
            year: '1967',
            title: 'Entry into State Legislature',
            description: 'First elected Member of the Maharashtra Legislative Assembly from Baramati.',
          },
          {
            year: '1978',
            title: 'Chief Minister of Maharashtra',
            description: 'Assumed office as Chief Minister of Maharashtra for the first time, returning in 1988 and 1993.',
          },
          {
            year: '1991–1993',
            title: 'Union Minister of Defence',
            description: 'Served in the Union Cabinet as Defence Minister while remaining deeply engaged with Maharashtra’s cooperative and farm economy.',
          },
          {
            year: '2004–2014',
            title: 'Union Minister of Agriculture',
            description: 'Led national agricultural, food, and cooperative policy discussions for a decade, including during the 2008–09 Union Budget farm debt relief framework.',
          },
          {
            year: '2017',
            title: 'Padma Vibhushan',
            description: 'Honoured by the Government of India with the Padma Vibhushan for public affairs and national service.',
          },
        ],
        legacyAndLessons:
          'Shri Sharadchandra Pawar Saheb’s public life underscores how combining cooperative institutions, scientific extension, and responsive farm credit policy can strengthen rural livelihoods across generations.',
        sources: [
          'Ministry of Agriculture & Farmers Welfare, Government of India',
          'Union Budget 2008–09 Documents & Press Information Bureau (PIB)',
          'Parliament of India (Lok Sabha & Rajya Sabha Official Member Profiles)',
        ],
      },
    },
  },
  {
    id: 'legend-ms-swaminathan',
    slug: 'dr-m-s-swaminathan',
    photoUrl: '/assets/aistudio/Screenshot_from_2026-11-22_18-34-23_b9c9968c.png',
    isFeatured: false,
    isPublished: true,
    sortOrder: 2,
    translations: {
      mr: {
        name: 'डॉ. एम. एस. स्वामीनाथन',
        title: 'भारताच्या हरित क्रांतीचे जनक',
        eraOrLifespan: '१९२५ – २०२३ · कृषी शास्त्रज्ञ व धोरणकर्ते',
        shortIntro:
          'उच्च उत्पादन देणाऱ्या गहू व भाताच्या वाणांच्या प्रसारातून भारताला अन्नधान्य स्वयंपूर्णतेकडे नेणारे थोर कृषी शास्त्रज्ञ व "सदाहरित क्रांती"चे प्रणेते.',
        fullBackground:
          'डॉ. मानकोम्बू संबासिवन स्वामीनाथन (७ ऑगस्ट १९२५ – २८ सप्टेंबर २०२३) हे भारतीय कृषी विज्ञानातील अग्रगण्य शास्त्रज्ञ होते. १९६० च्या दशकातील तीव्र अन्नटंचाईच्या काळात भारतीय कृषी संशोधन संस्था (IARI) आणि भारतीय कृषी संशोधन परिषद (ICAR) यांच्या माध्यमातून त्यांनी आधुनिक कृषी तंत्रज्ञान शेतकऱ्यांच्या शेतापर्यंत पोहोचवले.',
        educationAndCareer:
          'त्यांनी कोईम्बतूर कृषी महाविद्यालय, IARI नवी दिल्ली आणि केंब्रिज विद्यापीठ (Ph.D., १९५२) येथून शिक्षण घेतले. पुढे त्यांनी IARI चे संचालक (१९६६–१९७२), ICAR चे महासंचालक (१९७२–१९७९), केंद्रीय कृषी मंत्रालयाचे प्रधान सचिव, आंतरराष्ट्रीय भात संशोधन संस्थेचे (IRRI) महासंचालक (१९८२–१९८८) आणि राष्ट्रीय शेतकरी आयोगाचे अध्यक्ष (२००४–२००६) म्हणून कार्य केले.',
        majorAchievements: [
          '१९६० च्या दशकात उच्च उत्पादन देणाऱ्या अर्ध-बुट्या गहू आणि भाताच्या वाणांचे भारतीय परिस्थितीनुसार संशोधन व प्रसार.',
          'भारतातील अन्नधान्य उत्पादन वाढवून अन्न सुरक्षा बळकट करण्यात ऐतिहासिक भूमिका.',
          '१९८७ मध्ये प्रथम जागतिक अन्न पुरस्कार (World Food Prize) विजेते.',
          '१९८८ मध्ये चेन्नई येथे एम. एस. स्वामीनाथन रिसर्च फाउंडेशन (MSSRF) ची स्थापना.',
          'पद्मश्री (१९६७), पद्मभूषण (१९७२), पद्मविभूषण (१९८९) आणि भारतरत्न (२०२४) ने सन्मानित.',
        ],
        agricultureContributions: [
          'नॉर्मन बोरलॉग यांच्या सहकार्याने मेक्सिकन गहू वाणांचा भारतीय शेतीत यशस्वी समन्वय व राष्ट्रीय प्रात्यक्षिक प्रकल्प.',
          'मातीचे आरोग्य, जैवविविधता संवर्धन आणि हवामान-सहनशील पिकांच्या संशोधनावर भर.',
          '"सदाहरित क्रांती" (Evergreen Revolution) संकल्पनेतून पर्यावरणाचे नुकसान न करता शाश्वत उत्पादकता वाढीचा मंत्र.',
        ],
        ruralDevelopmentContributions: [
          'लहान व सीमांत शेतकऱ्यांना तंत्रज्ञान, बियाणे व ज्ञान केंद्रे (Village Knowledge Centres) उपलब्ध करून दिली.',
          'महिला शेतकऱ्यांचे अधिकार, तटीय जैवसंवर्धन आणि ग्रामीण पोषण सुरक्षेसाठी MSSRF द्वारे भरीव कार्य.',
          'राष्ट्रीय शेतकरी आयोगाच्या माध्यमातून शेतकऱ्यांचे उत्पन्न, उत्पादन खर्च आणि शाश्वत उपजीविकेवर शिफारसी.',
        ],
        schemesAndInitiatives: [
          'उच्च उत्पादन वाण कार्यक्रम (HYVP) आणि राष्ट्रीय प्रात्यक्षिक मोहीम (National Demonstrations).',
          'एम. एस. स्वामीनाथन रिसर्च फाउंडेशन (MSSRF, १९८८): ग्रामीण विकास, जैवविविधता व तटीय परिसंस्था संवर्धन.',
          'राष्ट्रीय शेतकरी आयोग (National Commission on Farmers, २००४–२००६): शेतकरी कल्याण व अन्न सुरक्षा अहवाल.',
        ],
        timeline: [
          {
            year: '१९५२',
            title: 'केंब्रिज विद्यापीठातून Ph.D.',
            description: 'वनस्पती आनुवंशिकशास्त्र व बटाटा-गहू संशोधनात उच्च शिक्षण पूर्ण केले.',
          },
          {
            year: '१९६६–१९७२',
            title: 'IARI चे संचालक व हरित क्रांती',
            description: 'उच्च उत्पादन देणाऱ्या गहू व तांदूळ वाणांचा देशव्यापी प्रसार.',
          },
          {
            year: '१९७२–१९७९',
            title: 'ICAR चे महासंचालक',
            description: 'भारतातील कृषी संशोधन व शिक्षण संस्थेचे बळकटीकरण.',
          },
          {
            year: '१९८७–१९८८',
            title: 'प्रथम जागतिक अन्न पुरस्कार व MSSRF',
            description: 'जागतिक अन्न पुरस्काराच्या रकमेतून चेन्नई येथे MSSRF ची स्थापना.',
          },
          {
            year: '२००४–२००६',
            title: 'राष्ट्रीय शेतकरी आयोग',
            description: 'भारतातील शेतकऱ्यांच्या सक्षमीकरणासाठी सखोल शिफारसी सादर.',
          },
        ],
        legacyAndLessons:
          'विज्ञान हे मानवी कल्याण, पर्यावरण संवर्धन आणि शेतकऱ्यांच्या सन्मानजनक उत्पन्नाशी जोडलेले असावे, हा डॉ. स्वामीनाथन यांचा दृष्टिकोन आजच्या शाश्वत शेतीसाठी दिशादर्शक आहे.',
        sources: [
          'एम. एस. स्वामीनाथन रिसर्च फाउंडेशन (MSSRF) अधिकृत अभिलेखागार',
          'भारतीय कृषी संशोधन परिषद (ICAR) व IARI नोंदी',
          'World Food Prize Foundation व पत्र सूचना कार्यालय (PIB)',
        ],
      },
      hi: {
        name: 'डॉ. एम. एस. स्वामीनाथन',
        title: 'भारत की हरित क्रांति के जनक',
        eraOrLifespan: '1925 – 2023 · कृषि वैज्ञानिक एवं नीति निर्माता',
        shortIntro:
          'उच्च उपज देने वाली गेहूं और धान की किस्मों के विकास व प्रसार द्वारा भारत को खाद्य सुरक्षा व आत्मनिर्भरता की ओर ले जाने वाले महान कृषि वैज्ञानिक और "सदाबहार क्रांति" के प्रणेता।',
        fullBackground:
          'डॉ. मानकोम्बू संबासिवन स्वामीनाथन (7 अगस्त 1925 – 28 सितंबर 2023) भारतीय कृषि विज्ञान के अग्रदूत थे। 1960 के दशक में देश के गंभीर खाद्य संकट के समय उन्होंने IARI और ICAR के माध्यम से वैज्ञानिक कृषि पद्धतियों को किसानों के खेतों तक पहुंचाया।',
        educationAndCareer:
          'उन्होंने कोयंबटूर कृषि महाविद्यालय, IARI नई दिल्ली और कैम्ब्रिज विश्वविद्यालय (Ph.D., 1952) से शिक्षा प्राप्त की। वे IARI के निदेशक (1966–1972), ICAR के महानिदेशक (1972–1979), केंद्रीय कृषि मंत्रालय के प्रधान सचिव, IRRI के महानिदेशक (1982–1988) और राष्ट्रीय किसान आयोग के अध्यक्ष (2004–2006) रहे।',
        majorAchievements: [
          '1960 के दशक में उच्च उपज वाली गेहूं और चावल की किस्मों के भारतीय अनुकूलन व प्रसार का नेतृत्व।',
          'भारत के खाद्यान्न उत्पादन में ऐतिहासिक वृद्धि और राष्ट्रीय खाद्य सुरक्षा की नींव।',
          '1987 में प्रथम विश्व खाद्य पुरस्कार (World Food Prize) से सम्मानित।',
          '1988 में चेन्नई में एम. एस. स्वामीनाथन रिसर्च फाउंडेशन (MSSRF) की स्थापना।',
          'पद्म श्री (1967), पद्म भूषण (1972), पद्म विभूषण (1989) तथा भारत रत्न (2024) से सम्मानित।',
        ],
        agricultureContributions: [
          'नॉर्मन बोरलॉग के साथ मिलकर उच्च उपज वाले गेहूं के भारतीय परिस्थितियों में सफल परीक्षण और विस्तार।',
          'मृदा स्वास्थ्य, जैव विविधता संरक्षण और टिकाऊ कृषि पर निरंतर शोध।',
          '"सदाबहार क्रांति" (Evergreen Revolution) का सिद्धांत—बिना पारिस्थितिक नुकसान के निरंतर उत्पादकता।',
        ],
        ruralDevelopmentContributions: [
          'छोटे किसानों के लिए ग्राम ज्ञान केंद्र (Village Knowledge Centres) और स्थानीय बीज संरक्षण कार्यक्रम।',
          'MSSRF के माध्यम से महिला किसानों के सशक्तिकरण, ग्रामीण पोषण और आजीविका विकास पर कार्य।',
          'राष्ट्रीय किसान आयोग की रिपोर्टों द्वारा किसानों की आय और आर्थिक सुरक्षा हेतु नीतिगत सुझाव।',
        ],
        schemesAndInitiatives: [
          'उच्च उपज किस्म कार्यक्रम (HYVP) एवं राष्ट्रीय प्रदर्शन परियोजनाएं।',
          'एम. एस. स्वामीनाथन रिसर्च फाउंडेशन (MSSRF, 1988): टिकाऊ कृषि एवं ग्रामीण विकास शोध संस्थान।',
          'राष्ट्रीय किसान आयोग (2004–2006): किसान कल्याण और कृषि नीति पर व्यापक रिपोर्ट।',
        ],
        timeline: [
          {
            year: '1952',
            title: 'कैम्ब्रिज से पीएच.डी.',
            description: 'पादप आनुवंशिकी में शोध पूर्ण कर भारतीय कृषि अनुसंधान में वापसी।',
          },
          {
            year: '1966–1972',
            title: 'IARI निदेशक एवं हरित क्रांति',
            description: 'उच्च उपज वाले गेहूं और धान की किस्मों का व्यापक खेत-स्तरीय प्रसार।',
          },
          {
            year: '1972–1979',
            title: 'ICAR के महानिदेशक',
            description: 'राष्ट्रीय कृषि अनुसंधान एवं शिक्षा नेटवर्क का विस्तार।',
          },
          {
            year: '1987–1988',
            title: 'विश्व खाद्य पुरस्कार व MSSRF',
            description: 'विश्व खाद्य पुरस्कार सम्मान के पश्चात चेन्नई में MSSRF की स्थापना।',
          },
          {
            year: '2004–2006',
            title: 'राष्ट्रीय किसान आयोग',
            description: 'किसानों की आर्थिक सुरक्षा और टिकाऊ खेती पर प्रमुख नीतिगत सिफारिशें।',
          },
        ],
        legacyAndLessons:
          'डॉ. स्वामीनाथन ने सिखाया कि कृषि विज्ञान तभी सार्थक है जब वह किसान की आय, मिट्टी की उर्वरता और प्रकृति के संतुलन को साथ लेकर चले।',
        sources: [
          'एम. एस. स्वामीनाथन रिसर्च फाउंडेशन (MSSRF)',
          'भारतीय कृषि अनुसंधान परिषद (ICAR) एवं IARI अभिलेख',
          'World Food Prize Foundation एवं पत्र सूचना कार्यालय (PIB)',
        ],
      },
      en: {
        name: 'Dr. M. S. Swaminathan',
        title: "Father of India's Green Revolution",
        eraOrLifespan: '1925 – 2023 · Agricultural Scientist & Policy Architect',
        shortIntro:
          'Renowned geneticist and agricultural leader whose work on high-yielding wheat and rice varieties, sustainable agriculture, and food security helped transform India from food scarcity to self-reliance.',
        fullBackground:
          'Dr. Mankombu Sambasivan Swaminathan (7 August 1925 – 28 September 2023) was one of the foremost architects of modern Indian agriculture. During the severe food shortages of the 1960s, he worked through IARI and ICAR to bring high-yielding crop science directly to Indian farmers.',
        educationAndCareer:
          'He studied agriculture at Madras Agricultural College (Coimbatore), completed postgraduate research at IARI New Delhi, and earned his Ph.D. in genetics at the University of Cambridge (1952). He went on to serve as Director of IARI (1966–1972), Director-General of ICAR (1972–1979), Principal Secretary in the Ministry of Agriculture, Director-General of IRRI (1982–1988), and Chairman of the National Commission on Farmers (2004–2006).',
        majorAchievements: [
          'Led Indian adaptation and rapid nationwide adoption of high-yielding semi-dwarf wheat and rice varieties during the Green Revolution.',
          'Strengthened national food production and food security infrastructure through IARI and ICAR.',
          'First recipient of the World Food Prize (1987).',
          'Founded the M. S. Swaminathan Research Foundation (MSSRF) in Chennai in 1988.',
          'Awarded Padma Shri (1967), Padma Bhushan (1972), Padma Vibhushan (1989), and Bharat Ratna (conferred 2024).',
        ],
        agricultureContributions: [
          'Collaborated with Dr. Norman Borlaug and Indian breeders to introduce, test, and adapt high-yielding wheat across irrigated tracts.',
          'Championed integrated soil health, biodiversity conservation, and climate-resilient crops.',
          'Articulated the vision of an "Evergreen Revolution"—achieving productivity gains in perpetuity without ecological or social harm.',
        ],
        ruralDevelopmentContributions: [
          'Built Village Knowledge Centres and community seed banks through MSSRF to empower smallholder and women farmers.',
          'Linked coastal mangrove restoration and biodiversity conservation with rural livelihoods.',
          'Guided national policy recommendations through the National Commission on Farmers on farm incomes and rural resilience.',
        ],
        schemesAndInitiatives: [
          'High-Yielding Varieties Programme (HYVP) & National Demonstrations on farmers’ fields.',
          'M. S. Swaminathan Research Foundation (MSSRF, 1988): Pro-poor, pro-nature, and pro-women rural research foundation.',
          'National Commission on Farmers (2004–2006): Comprehensive reports on farmer welfare, credit, and sustainable production.',
        ],
        timeline: [
          {
            year: '1952',
            title: 'Ph.D. at Cambridge University',
            description: 'Completed doctoral genetics research and returned to serve Indian agricultural science.',
          },
          {
            year: '1966–1972',
            title: 'Director of IARI & Green Revolution',
            description: 'Coordinated nationwide demonstrations and adoption of high-yielding wheat and rice.',
          },
          {
            year: '1972–1979',
            title: 'Director-General of ICAR',
            description: 'Expanded national agricultural research institutes and state agricultural university partnerships.',
          },
          {
            year: '1987–1988',
            title: 'World Food Prize & MSSRF',
            description: 'Received the inaugural World Food Prize and used the proceeds to establish MSSRF in Chennai.',
          },
          {
            year: '2004–2006',
            title: 'National Commission on Farmers',
            description: 'Chaired the national commission examining farmer distress, productivity, and sustainability.',
          },
        ],
        legacyAndLessons:
          'Dr. Swaminathan’s life teaches that scientific excellence achieves its highest purpose when placed in service of small farmers, ecological balance, and nutritional security.',
        sources: [
          'M. S. Swaminathan Research Foundation (MSSRF) Archives',
          'Indian Council of Agricultural Research (ICAR) & IARI Records',
          'World Food Prize Foundation & Press Information Bureau (PIB)',
        ],
      },
    },
  },
  {
    id: 'legend-verghese-kurien',
    slug: 'dr-verghese-kurien',
    photoUrl: '/assets/aistudio/Screenshot_from_2026-11-22_18-35-04_070ed52d.png',
    isFeatured: false,
    isPublished: true,
    sortOrder: 3,
    translations: {
      mr: {
        name: 'डॉ. वर्गीस कुरियन',
        title: 'भारताच्या धवल क्रांतीचे जनक',
        eraOrLifespan: '१९२१ – २०१२ · दुग्ध सहकार शिल्पकार',
        shortIntro:
          '"ऑपरेशन फ्लड" आणि राष्ट्रीय दुग्ध विकास मंडळाच्या (NDDB) माध्यमातून कोट्यवधी ग्रामीण दूध उत्पादकांना आर्थिक स्वावलंबन देणारे धवल क्रांतीचे शिल्पकार.',
        fullBackground:
          'डॉ. वर्गीस कुरियन (२६ नोव्हेंबर १९२१ – ९ सप्टेंबर २०१२) हे भारताच्या धवल क्रांतीचे (White Revolution) प्रमुख शिल्पकार होते. शेतकऱ्यांच्या मालकीच्या सहकारी संस्थांद्वारे दूध संकलन, प्रक्रिया आणि थेट बाजारपेठ उभी करून त्यांनी भारताला दुग्ध उत्पादनात जगात अग्रगण्य बनवले.',
        educationAndCareer:
          'मद्रासच्या लोयोला कॉलेजमधून भौतिकशास्त्र व अभियांत्रिकी महाविद्यालयातून यांत्रिक अभियांत्रिकीचे शिक्षण घेतल्यानंतर त्यांनी १९४८ मध्ये मिशिगन स्टेट विद्यापीठातून पदव्युत्तर पदवी घेतली. १९४९ मध्ये गुजरातच्या आनंद येथे येऊन त्यांनी त्रिभुवनदास पटेल यांच्या सोबत कैरा जिल्हा सहकारी दूध उत्पादक संघाची (अमूल) उभारणी केली. १९६५ मध्ये स्थापन झालेल्या राष्ट्रीय दुग्ध विकास मंडळाचे (NDDB) ते संस्थापक अध्यक्ष होते.',
        majorAchievements: [
          '१९७० मध्ये सुरू झालेल्या जगातील सर्वात मोठ्या दुग्ध विकास कार्यक्रम "ऑपरेशन फ्लड"चे नेतृत्व.',
          'राष्ट्रीय दुग्ध विकास मंडळ (NDDB) व गुजरात कोऑपरेटिव्ह मिल्क मार्केटिंग फेडरेशन (GCMMF) ची स्थापना व मार्गदर्शन.',
          'ग्रामीण व्यवस्थापन शिक्षणासाठी १९७९ मध्ये आनंद येथे IRMA संस्थेची स्थापना.',
          'रॅमन मॅगसेसे पुरस्कार (१९६३), पद्मश्री (१९६५), पद्मभूषण (१९६६), जागतिक अन्न पुरस्कार (१९८९) आणि पद्मविभूषण (१९९९) प्राप्त.',
        ],
        agricultureContributions: [
          'मिश्र शेतीसोबत पशुपालन व दुग्ध व्यवसायाला शेतकऱ्यांच्या दैनंदिन उत्पन्नाचा विश्वासार्ह स्रोत बनवले.',
          'म्हशीच्या दुधापासून दुग्ध पावडर व शिशु आहार निर्मितीचे तंत्रज्ञान भारतात यशस्वी केले.',
          'पशुआरोग्य सेवा, कृत्रिम रेतन व चारा सुधारणा कार्यक्रमांद्वारे दुग्ध उत्पादकता वाढवली.',
        ],
        ruralDevelopmentContributions: [
          'लाखो लहान व भूमिहीन ग्रामीण कुटुंबांना, विशेषतः ग्रामीण महिलांना, नियमित रोख उत्पन्न व रोजगार मिळवून दिला.',
          'मध्यस्थांशिवाय शेतकऱ्यांच्या हातात नफा देणारे त्रिस्तरीय "आनंद पॅटर्न" सहकारी मॉडेल देशभर उभे केले.',
          'ग्रामीण विकासात लोकशाही सहकार आणि व्यावसायिक व्यवस्थापनाचा समन्वय साधला.',
        ],
        schemesAndInitiatives: [
          'ऑपरेशन फ्लड (टप्पा १, २ व ३ — १९७०–१९९६): संपूर्ण भारतात सहकारी दुग्ध जाळे उभारणारा ऐतिहासिक राष्ट्रीय कार्यक्रम.',
          'राष्ट्रीय दुग्ध विकास मंडळ (NDDB, १९६५): आनंद पॅटर्न सहकारी संघांना तांत्रिक व आर्थिक पाठबळ.',
          'इन्स्टिट्यूट ऑफ रुरल मॅनेजमेंट आनंद (IRMA, १९७९): ग्रामीण संस्थांसाठी प्रशिक्षित व्यवस्थापक तयार करणारी संस्था.',
        ],
        timeline: [
          {
            year: '१९४९',
            title: 'आनंद येथे कार्य सुरू',
            description: 'त्रिभुवनदास पटेल यांच्या सहकार्याने दूध उत्पादक सहकारी संघाचे तांत्रिक नेतृत्व हाती घेतले.',
          },
          {
            year: '१९६५',
            title: 'NDDB ची स्थापना',
            description: 'राष्ट्रीय दुग्ध विकास मंडळाचे संस्थापक अध्यक्ष म्हणून नेमणूक.',
          },
          {
            year: '१९७०',
            title: 'ऑपरेशन फ्लड प्रारंभ',
            description: 'देशभरात ग्रामीण दुग्ध सहकारी संघांची धवल क्रांती सुरू झाली.',
          },
          {
            year: '१९७९',
            title: 'IRMA ची स्थापना',
            description: 'ग्रामीण व सहकारी व्यवस्थापनासाठी समर्पित उच्च शिक्षण संस्था सुरू.',
          },
          {
            year: '१९८९–१९९९',
            title: 'जागतिक अन्न पुरस्कार व पद्मविभूषण',
            description: 'ग्रामीण समृद्धीतील अद्वितीय कार्याचा राष्ट्रीय व आंतरराष्ट्रीय सन्मान.',
          },
        ],
        legacyAndLessons:
          'शेतकऱ्यांनी एकत्र येऊन स्वतःच्या सहकारी संस्थांचे व्यवस्थापन केल्यास ग्रामीण भारत स्वतःचे भवितव्य घडवू शकतो, ही डॉ. कुरियन यांची कायमस्वरूपी शिकवण आहे.',
        sources: [
          'राष्ट्रीय दुग्ध विकास मंडळ (NDDB) अधिकृत इतिहास',
          'अमूल / GCMMF अभिलेखागार व IRMA नोंदी',
          'World Food Prize Foundation व भारत सरकार PIB',
        ],
      },
      hi: {
        name: 'डॉ. वर्गीस कुरियन',
        title: 'भारत की श्वेत क्रांति के जनक',
        eraOrLifespan: '1921 – 2012 · दुग्ध सहकारिता के शिल्पकार',
        shortIntro:
          '"ऑपरेशन फ्लड" और राष्ट्रीय डेयरी विकास बोर्ड (NDDB) के माध्यम से करोड़ों ग्रामीण दुग्ध उत्पादकों को आर्थिक सशक्तिकरण दिलाने वाले भारत की श्वेत क्रांति के सूत्रधार।',
        fullBackground:
          'डॉ. वर्गीस कुरियन (26 नवंबर 1921 – 9 सितंबर 2012) भारत की श्वेत क्रांति के प्रमुख शिल्पकार थे। किसानों के स्वामित्व वाली सहकारी समितियों के माध्यम से दूध संग्रहण, प्रसंस्करण और विपणन की प्रणाली खड़ी कर उन्होंने भारत को विश्व का प्रमुख दुग्ध उत्पादक राष्ट्र बनाने की नींव रखी।',
        educationAndCareer:
          'मद्रास से विज्ञान व यांत्रिक अभियांत्रिकी की शिक्षा के बाद उन्होंने 1948 में मिशिगन स्टेट विश्वविद्यालय से स्नातकोत्तर डिग्री प्राप्त की। 1949 में गुजरात के आणंद में उन्होंने त्रिभुवनदास पटेल के साथ मिलकर अमूल (कैरा जिला सहकारी दुग्ध उत्पादक संघ) को सशक्त बनाया। 1965 में वे राष्ट्रीय डेयरी विकास बोर्ड (NDDB) के संस्थापक अध्यक्ष बने।',
        majorAchievements: [
          '1970 में प्रारंभ हुए विश्व के सबसे बड़े डेयरी विकास कार्यक्रम "ऑपरेशन फ्लड" का नेतृत्व।',
          'राष्ट्रीय डेयरी विकास बोर्ड (NDDB) और GCMMF (अमूल) का मार्गदर्शन।',
          'ग्रामीण प्रबंधन के लिए 1979 में आणंद में IRMA की स्थापना।',
          'रेमन मैगसेसे पुरस्कार (1963), पद्म श्री (1965), पद्म भूषण (1966), विश्व खाद्य पुरस्कार (1989) एवं पद्म विभूषण (1999) से सम्मानित।',
        ],
        agricultureContributions: [
          'पशुपालन और डेयरी को कृषि के साथ जोड़कर किसानों की नियमित आय का मजबूत आधार बनाया।',
          'भैंस के दूध से दूध पाउडर और शिशु आहार उत्पादन की स्वदेशी तकनीक को सफल किया।',
          'पशु चिकित्सा, उन्नत चारा और कृत्रिम गर्भाधान सेवाओं का गांवों तक विस्तार किया।',
        ],
        ruralDevelopmentContributions: [
          'लाखों छोटे, भूमिहीन किसानों और ग्रामीण महिलाओं को दैनिक नकद आय व सम्मानजनक रोजगार उपलब्ध कराया।',
          'बिचौलियों को समाप्त कर किसानों के नियंत्रण वाला तीन-स्तरीय "आणंद पैटर्न" सहकारी मॉडल पूरे देश में लागू किया।',
          'ग्रामीण क्षेत्रों में स्थानीय नेतृत्व और पेशेवर प्रबंधन के समन्वय की मिसाल कायम की।',
        ],
        schemesAndInitiatives: [
          'ऑपरेशन फ्लड (1970–1996): देशव्यापी दुग्ध सहकारी क्रांति कार्यक्रम।',
          'राष्ट्रीय डेयरी विकास बोर्ड (NDDB, 1965): सहकारी दुग्ध संघों को तकनीकी एवं वित्तीय सहायता।',
          'ग्रामीण प्रबंधन संस्थान आणंद (IRMA, 1979): ग्रामीण एवं सहकारी प्रबंधन शिक्षा केंद्र।',
        ],
        timeline: [
          {
            year: '1949',
            title: 'आणंद में पदार्पण',
            description: 'त्रिभुवनदास पटेल के साथ किसान सहकारी दुग्ध आंदोलन से जुड़े।',
          },
          {
            year: '1965',
            title: 'NDDB की स्थापना',
            description: 'राष्ट्रीय डेयरी विकास बोर्ड के संस्थापक अध्यक्ष नियुक्त।',
          },
          {
            year: '1970',
            title: 'ऑपरेशन फ्लड का शुभारंभ',
            description: 'भारत के गांवों को राष्ट्रीय दुग्ध ग्रिड से जोड़ने की ऐतिहासिक शुरुआत।',
          },
          {
            year: '1979',
            title: 'IRMA की स्थापना',
            description: 'ग्रामीण प्रबंधन पेशेवरों के प्रशिक्षण हेतु संस्थान की स्थापना।',
          },
          {
            year: '1989–1999',
            title: 'विश्व खाद्य पुरस्कार व पद्म विभूषण',
            description: 'ग्रामीण सहकारिता और खाद्य पोषण में योगदान का सर्वोच्च सम्मान।',
          },
        ],
        legacyAndLessons:
          'जब किसानों को स्वयं अपनी सहकारी संस्थाओं का स्वामी बनाया जाता है, तब ग्रामीण अर्थव्यवस्था टिकाऊ समृद्धि हासिल करती है—यही डॉ. कुरियन की अमूल्य विरासत है।',
        sources: [
          'राष्ट्रीय डेयरी विकास बोर्ड (NDDB) अभिलेखागार',
          'अमूल / GCMMF एवं IRMA ऐतिहासिक दस्तावेज़',
          'World Food Prize Foundation एवं पत्र सूचना कार्यालय (PIB)',
        ],
      },
      en: {
        name: 'Dr. Verghese Kurien',
        title: "Father of India's White Revolution",
        eraOrLifespan: '1921 – 2012 · Architect of Dairy Cooperatives',
        shortIntro:
          'Social entrepreneur and Founding Chairman of NDDB who spearheaded Operation Flood, empowering millions of rural milk producers through farmer-owned dairy cooperatives.',
        fullBackground:
          'Dr. Verghese Kurien (26 November 1921 – 9 September 2012) transformed India from a milk-deficient nation into one of the world’s largest dairy producers. By placing dairy processing and marketing directly in the hands of farmer cooperatives, he created a resilient rural income engine.',
        educationAndCareer:
          'After studying physics and mechanical engineering in Madras, he earned a Master’s degree from Michigan State University (1948) and trained in dairy engineering in Bengaluru. Arriving in Anand, Gujarat in 1949, he partnered with Tribhuvandas Patel to build Kaira District Co-operative Milk Producers’ Union (Amul). In 1965, he became the Founding Chairman of the National Dairy Development Board (NDDB).',
        majorAchievements: [
          'Led Operation Flood (launched in 1970), creating a nationwide network of farmer-owned dairy cooperatives.',
          'Founding Chairman of the National Dairy Development Board (NDDB) and longtime leader of GCMMF (Amul).',
          'Established the Institute of Rural Management Anand (IRMA) in 1979 to train rural management professionals.',
          'Honoured with the Ramon Magsaysay Award (1963), Padma Shri (1965), Padma Bhushan (1966), World Food Prize (1989), and Padma Vibhushan (1999).',
        ],
        agricultureContributions: [
          'Integrated smallholder dairy farming with crop agriculture to stabilize year-round farm household earnings.',
          'Pioneered commercial manufacture of skim milk powder and condensed milk from buffalo milk.',
          'Expanded veterinary care, artificial insemination, and balanced cattle feed services across village societies.',
        ],
        ruralDevelopmentContributions: [
          'Provided steady daily cash income and rural employment to millions of small farmers, landless workers, and rural women.',
          'Scaled the three-tier "Anand Pattern" cooperative structure eliminating exploitative middlemen.',
          'Demonstrated how democratic village cooperatives paired with professional management can drive rural prosperity.',
        ],
        schemesAndInitiatives: [
          'Operation Flood (Phases I–III, 1970–1996): National dairy cooperative grid connecting rural producers to urban consumers.',
          'National Dairy Development Board (NDDB, 1965): Institutional backbone replicating the Anand Pattern across Indian states.',
          'Institute of Rural Management Anand (IRMA, 1979): Dedicated institution for rural and cooperative management education.',
        ],
        timeline: [
          {
            year: '1949',
            title: 'Anand Cooperative Partnership',
            description: 'Joined forces with Tribhuvandas Patel in Anand, laying the foundation for Amul’s cooperative growth.',
          },
          {
            year: '1965',
            title: 'Founding of NDDB',
            description: 'Appointed Founding Chairman of the National Dairy Development Board.',
          },
          {
            year: '1970',
            title: 'Launch of Operation Flood',
            description: 'Initiated the landmark multi-phase White Revolution across India.',
          },
          {
            year: '1979',
            title: 'Establishment of IRMA',
            description: 'Founded the Institute of Rural Management Anand to build rural institutional leadership.',
          },
          {
            year: '1989–1999',
            title: 'Global & National Honours',
            description: 'Conferred the World Food Prize (1989) and Padma Vibhushan (1999).',
          },
        ],
        legacyAndLessons:
          'Dr. Kurien proved that when technology, professional management, and farmer ownership unite inside cooperatives, rural communities gain lasting dignity and economic strength.',
        sources: [
          'National Dairy Development Board (NDDB) Historical Records',
          'Amul / GCMMF & IRMA Institutional Archives',
          'World Food Prize Foundation & Press Information Bureau (PIB)',
        ],
      },
    },
  },
  {
    id: 'legend-bp-pal',
    slug: 'dr-benjamin-peary-pal',
    photoUrl: '/assets/aistudio/Screenshot_from_2026-11-22_18-35-49_86617168.png',
    isFeatured: false,
    isPublished: true,
    sortOrder: 4,
    translations: {
      mr: {
        name: 'डॉ. बेंजामिन पिअरी पाल',
        title: 'भारतीय कृषी विज्ञानाचे आद्य प्रवर्तक',
        eraOrLifespan: '१९०६ – १९८९ · गहू आनुवंशिकशास्त्रज्ञ व ICAR चे पहिले महासंचालक',
        shortIntro:
          'तांबेरा व रोगप्रतिकारक गव्हाचे वाण विकसित करून भारतीय कृषी संशोधन संस्था (IARI) व ICAR च्या पहिल्या महासंचालकपदी पायाभरणी करणारे थोर शास्त्रज्ञ.',
        fullBackground:
          'डॉ. बेंजामिन पिअरी पाल (२६ मे १९०६ – १४ सप्टेंबर १९८९) हे भारतातील आधुनिक वनस्पती प्रजनन व कृषी संशोधनाचे शिल्पकार होते. गव्हावरील विविध तांबेरा रोगांपासून पिकांचे संरक्षण करणारे वाण विकसित करून त्यांनी भारताच्या गहू उत्पादनाला वैज्ञानिक स्थैर्य दिले.',
        educationAndCareer:
          'पंजाबमधील मुकंदपूर येथे जन्मलेल्या डॉ. पाल यांनी रंगून विद्यापीठातून वनस्पतिशास्त्रात B.Sc. व M.Sc. पूर्ण केले. १९३३ मध्ये त्यांनी केंब्रिज विद्यापीठातून गहू आनुवंशिकशास्त्रात Ph.D. पदवी मिळवली. त्यानंतर ते IARI (इम्पीरियल/इंडियन अ‍ॅग्रिकल्चरल रिसर्च इन्स्टिट्यूट) मध्ये रुजू झाले. १९५१ मध्ये ते IARI चे संचालक झाले आणि १९६५ मध्ये पुनर्रचित ICAR चे पहिले महासंचालक म्हणून नियुक्त झाले.',
        majorAchievements: [
          'तिन्ही प्रकारच्या तांबेरा रोगांना (Rusts) प्रतिकारक असलेला प्रसिद्ध "NP 809" आणि NP 700/800 मालिकेतील गहू वाण विकसित केले.',
          '१९६५ मध्ये भारतीय कृषी संशोधन परिषदेचे (ICAR) पहिले महासंचालक म्हणून कार्यभार.',
          '१९५१ ते १९६५ या काळात IARI मध्ये कृषी पदव्युत्तर शिक्षण आणि आधुनिक प्रयोगशाळांचा विस्तार.',
          'रॉयल सोसायटीचे फेलो (FRS, १९७२), पद्मश्री (१९५९), पद्मभूषण (१९६८) आणि पद्मविभूषण (१९८७) ने सन्मानित.',
        ],
        agricultureContributions: [
          'गहू प्रजनन आणि रोगप्रतिकारक वाणांच्या संशोधनामुळे शेतकऱ्यांच्या पिकांचे तांबेरा रोगापासून संरक्षण झाले.',
          'अखिल भारतीय समन्वित पीक सुधारणा प्रकल्पांना (All India Coordinated Research Projects) संस्थात्मक चालना.',
          'बटाटा, तंबाखू व गुलाबाच्या विविध प्रजातींवरही मौलिक वनस्पती शास्त्रीय संशोधन केले.',
        ],
        ruralDevelopmentContributions: [
          'प्रयोगशाळेतील कृषी संशोधन राज्यांमधील कृषी विद्यापीठे आणि शेतकऱ्यांच्या शेतांपर्यंत पोहोचवणारी राष्ट्रीय यंत्रणा उभी केली.',
          'पीक नुकसान टळल्यामुळे ग्रामीण शेतकऱ्यांच्या अन्न व आर्थिक सुरक्षिततेत मोठी मदत झाली.',
        ],
        schemesAndInitiatives: [
          'न्यू पुसा (NP) गहू मालिका वाण संशोधन कार्यक्रम (IARI).',
          'ICAR ची १९६५ मधील पुनर्रचना व अखिल भारतीय समन्वित कृषी संशोधन प्रकल्प.',
          'IARI पदव्युत्तर महाविद्यालय (Post-Graduate School) उभारणीस नेतृत्व.',
        ],
        timeline: [
          {
            year: '१९३३',
            title: 'केंब्रिज विद्यापीठातून Ph.D.',
            description: 'गव्हाच्या संकर ओज (Hybrid Vigour) व आनुवंशिकतेवर संशोधन पूर्ण केले.',
          },
          {
            year: '१९५१',
            title: 'IARI चे संचालक',
            description: 'भारतीय कृषी संशोधन संस्थेचे पहिले भारतीय व पूर्णवेळ वैज्ञानिक प्रमुख म्हणून कार्य.',
          },
          {
            year: '१९५० च्या दशकात',
            title: 'NP 809 रोगप्रतिकारक गहू',
            description: 'पिवळा, तपकिरी व काळा तांबेरा या तीनही रोगांना प्रतिकारक गहू वाणाचा विकास.',
          },
          {
            year: '१९६५',
            title: 'ICAR चे पहिले महासंचालक',
            description: 'देशभरातील कृषी संशोधन संस्थांचे एका छत्राखाली संघटन करून हरित क्रांतीला वैज्ञानिक आधार दिला.',
          },
          {
            year: '१९८७',
            title: 'पद्मविभूषण सन्मान',
            description: 'भारतीय कृषी विज्ञानातील आयुष्यभराच्या योगदानाबद्दल राष्ट्रीय सन्मान.',
          },
        ],
        legacyAndLessons:
          'दिर्घकालीन मूलभूत संशोधन आणि मजबूत वैज्ञानिक संस्थांची उभारणीच देशाच्या शेतीचे रक्षण करते, हा डॉ. बी. पी. पाल यांच्या कार्याचा मोठा धडा आहे.',
        sources: [
          'भारतीय कृषी संशोधन परिषद (ICAR) ऐतिहासिक प्रकाशने',
          'भारतीय कृषी संशोधन संस्था (IARI) अभिलेख',
          'Biographical Memoirs of Fellows of the Royal Society & INSA',
        ],
      },
      hi: {
        name: 'डॉ. बेंजामिन पियरी पाल',
        title: 'भारतीय कृषि विज्ञान के अग्रदूत',
        eraOrLifespan: '1906 – 1989 · गेहूं आनुवंशिकीविद् एवं ICAR के प्रथम महानिदेशक',
        shortIntro:
          'रोग-प्रतिरोधी गेहूं की किस्मों के विकास और IARI तथा ICAR के प्रथम महानिदेशक के रूप में भारतीय कृषि विज्ञान की सुदृढ़ नींव रखने वाले महान वैज्ञानिक।',
        fullBackground:
          'डॉ. बेंजामिन पियरी पाल (26 मई 1906 – 14 सितंबर 1989) भारतीय पादप प्रजनन एवं कृषि विज्ञान के प्रमुख प्रणेता थे। गेहूं के रतुआ (Rust) रोगों से लड़ने वाली उन्नत किस्में विकसित कर उन्होंने भारतीय किसानों की फसलों को सुरक्षा और स्थिरता प्रदान की।',
        educationAndCareer:
          'पंजाब के मुकंदपुर में जन्मे डॉ. पाल ने रंगून विश्वविद्यालय से वनस्पति विज्ञान में बी.एससी. और एम.एससी. किया तथा 1933 में कैम्ब्रिज विश्वविद्यालय से गेहूं आनुवंशिकी में पीएच.डी. प्राप्त की। वे IARI (भारतीय कृषि अनुसंधान संस्थान) में वैज्ञानिक व निदेशक (1951–1965) रहे और 1965 में पुनर्गठित ICAR के प्रथम महानिदेशक नियुक्त हुए।',
        majorAchievements: [
          'गेहूं की NP 700, NP 800 श्रृंखला तथा तीनों रतुआ रोगों के प्रति प्रतिरोधी प्रसिद्ध किस्म NP 809 का विकास।',
          '1965 में भारतीय कृषि अनुसंधान परिषद (ICAR) के प्रथम महानिदेशक बने।',
          'IARI में स्नातकोत्तर कृषि शिक्षा और आधुनिक अनुसंधान विभागों का सुदृढ़ीकरण।',
          'रॉयल सोसाइटी के फेलो (FRS, 1972), पद्म श्री (1959), पद्म भूषण (1968) और पद्म विभूषण (1987) से सम्मानित।',
        ],
        agricultureContributions: [
          'रोग-प्रतिरोधी गेहूं प्रजनन से फसल क्षति को कम कर खाद्यान्न उत्पादन को सुरक्षित बनाया।',
          'अखिल भारतीय समन्वित फसल अनुसंधान परियोजनाओं को संस्थागत मजबूती दी।',
          'गेहूं के साथ-साथ आलू, तंबाकू और गुलाब के पादप प्रजनन में भी महत्वपूर्ण योगदान दिया।',
        ],
        ruralDevelopmentContributions: [
          'देश के कृषि अनुसंधान संस्थानों और राज्य कृषि विश्वविद्यालयों को जोड़कर खेतों तक नई तकनीक पहुंचाने की व्यवस्था बनाई।',
          'रोग-प्रतिरोधी बीजों से ग्रामीण किसानों की उपज और आय सुरक्षा में प्रत्यक्ष सहायता मिली।',
        ],
        schemesAndInitiatives: [
          'न्यू पूसा (NP) गेहूं प्रजनन एवं रोग-प्रतिरोध अनुसंधान कार्यक्रम।',
          '1965 में ICAR का राष्ट्रीय पुनर्गठन एवं समन्वित अनुसंधान नेटवर्क।',
          'IARI स्नातकोत्तर कृषि महाविद्यालय (Post-Graduate School) का विकास।',
        ],
        timeline: [
          {
            year: '1933',
            title: 'कैम्ब्रिज से पीएच.डी.',
            description: 'गेहूं आनुवंशिकी में शोध पूर्ण कर भारतीय कृषि अनुसंधान में सेवा आरंभ।',
          },
          {
            year: '1951',
            title: 'IARI के निदेशक',
            description: 'भारतीय कृषि अनुसंधान संस्थान के प्रमुख बनकर शोध एवं शिक्षा का विस्तार किया।',
          },
          {
            year: '1950 का दशक',
            title: 'NP 809 गेहूं किस्म',
            description: 'तीनों प्रकार के रतुआ रोगों से सुरक्षित उन्नत गेहूं किस्म विकसित की।',
          },
          {
            year: '1965',
            title: 'ICAR के प्रथम महानिदेशक',
            description: 'राष्ट्रीय कृषि अनुसंधान प्रणाली का एकीकरण कर हरित क्रांति को वैज्ञानिक आधार दिया।',
          },
          {
            year: '1987',
            title: 'पद्म विभूषण सम्मान',
            description: 'भारतीय कृषि विज्ञान में आजीवन सेवा के लिए राष्ट्र द्वारा सम्मानित।',
          },
        ],
        legacyAndLessons:
          'सुदृढ़ वैज्ञानिक संस्थान और धैर्यपूर्ण फसल अनुसंधान ही किसी राष्ट्र की कृषि सुरक्षा की असली ढाल होते हैं—डॉ. बी. पी. पाल का जीवन यही संदेश देता है।',
        sources: [
          'भारतीय कृषि अनुसंधान परिषद (ICAR) ऐतिहासिक अभिलेख',
          'भारतीय कृषि अनुसंधान संस्थान (IARI) प्रकाशन',
          'रॉयल सोसाइटी एवं INSA जीवनी अभिलेख',
        ],
      },
      en: {
        name: 'Dr. Benjamin Peary Pal',
        title: 'Pioneer of Indian Agricultural Science',
        eraOrLifespan: '1906 – 1989 · Wheat Geneticist & First Director-General of ICAR',
        shortIntro:
          'Pioneering plant breeder who developed rust-resistant wheat varieties at IARI and served as the first Director-General of the reorganized Indian Council of Agricultural Research (ICAR).',
        fullBackground:
          'Dr. Benjamin Peary Pal (26 May 1906 – 14 September 1989) laid the scientific bedrock of modern crop breeding in India. By breeding wheat varieties capable of withstanding devastating rust diseases, he safeguarded farm harvests and prepared India’s research infrastructure for the Green Revolution.',
        educationAndCareer:
          'Born in Mukandpur, Punjab, he earned his B.Sc. and M.Sc. in Botany from Rangoon University before completing his Ph.D. in wheat genetics at the University of Cambridge in 1933. Returning to India, he joined the Indian Agricultural Research Institute (IARI), became its Director in 1951, and in 1965 was appointed the first Director-General of the reorganized ICAR.',
        majorAchievements: [
          'Bred the renowned rust-resistant New Pusa (NP) wheat series—including NP 700, NP 800, and NP 809 resistant to all three wheat rusts.',
          'Appointed first Director-General of the reorganized Indian Council of Agricultural Research (ICAR) in 1965.',
          'Transformed IARI into a premier postgraduate research and agricultural university institution.',
          'Elected Fellow of the Royal Society (FRS, 1972) and awarded Padma Shri (1959), Padma Bhushan (1968), and Padma Vibhushan (1987).',
        ],
        agricultureContributions: [
          'Established systematic disease-resistance breeding in wheat, dramatically reducing crop losses caused by black, brown, and yellow rusts.',
          'Built All-India Coordinated Crop Improvement Projects uniting central and state researchers.',
          'Contributed to genetics and breeding research in potatoes, tobacco, and ornamental roses.',
        ],
        ruralDevelopmentContributions: [
          'Connected central laboratory breakthroughs to regional stations and farmers’ fields across rural India.',
          'Protected smallholder wheat growers from catastrophic seasonal rust epidemics through reliable improved seed lines.',
        ],
        schemesAndInitiatives: [
          'New Pusa (NP) Disease-Resistant Wheat Breeding Programme at IARI.',
          '1965 Reorganization of ICAR and All-India Coordinated Research Projects.',
          'Establishment and expansion of the IARI Post-Graduate School.',
        ],
        timeline: [
          {
            year: '1933',
            title: 'Ph.D. in Wheat Genetics',
            description: 'Completed doctoral research at Cambridge University on hybrid vigour and wheat genetics.',
          },
          {
            year: '1951',
            title: 'Director of IARI',
            description: 'Assumed leadership of the Indian Agricultural Research Institute and expanded national crop research.',
          },
          {
            year: '1950s',
            title: 'NP 809 Wheat Release',
            description: 'Released the landmark NP 809 wheat variety combining resistance to all three major wheat rusts.',
          },
          {
            year: '1965',
            title: 'First Director-General of ICAR',
            description: 'Appointed inaugural Director-General of the reorganized ICAR, unifying national agricultural research.',
          },
          {
            year: '1987',
            title: 'Padma Vibhushan',
            description: 'Honoured with the Padma Vibhushan for lifelong contributions to Indian science and agriculture.',
          },
        ],
        legacyAndLessons:
          'Dr. B. P. Pal’s career demonstrates that patient foundational science and strong public research institutions are indispensable for lasting agricultural progress.',
        sources: [
          'Indian Council of Agricultural Research (ICAR) Institutional Archives',
          'Indian Agricultural Research Institute (IARI) Historical Publications',
          'Biographical Memoirs of Fellows of the Royal Society & INSA',
        ],
      },
    },
  },
  {
    id: 'legend-ajitdada-pawar',
    slug: 'late-ajitdada-pawar',
    photoUrl: '/assets/aistudio/Screenshot_from_2026-11-22_18-37-03_b5981f4d.png',
    isFeatured: false,
    isPublished: true,
    sortOrder: 5,
    translations: {
      mr: {
        name: 'स्वर्गीय अजितदादा पवार',
        title: 'महाराष्ट्राच्या कृषी व ग्रामीण विकासातील योगदानकर्ते',
        eraOrLifespan: '१९५९ – २०२६ · महाराष्ट्राचे माजी उपमुख्यमंत्री व अर्थमंत्री',
        shortIntro:
          'महाराष्ट्राचे उपमुख्यमंत्री व अर्थमंत्री म्हणून राज्याचा अर्थसंकल्प, सिंचन प्रकल्प, ग्रामीण पायाभूत सुविधा आणि शेतकरी कर्जमुक्ती योजनांच्या अंमलबजावणीत योगदान देणारे नेते.',
        fullBackground:
          'स्वर्गीय अजितदादा पवार यांचा जन्म २२ जुलै १९५९ रोजी अहमदनगर जिल्ह्यातील देवळाली प्रवरा येथे झाला. महाराष्ट्र विधानसभेचे दीर्घकाळ सदस्य राहिलेल्या स्वर्गीय अजितदादा पवार यांनी राज्याचे उपमुख्यमंत्री, अर्थ व नियोजन मंत्री, तसेच जलसंपदा (सिंचन), ग्रामविकास, कृषी आणि ऊर्जा यांसारख्या महत्त्वाच्या खात्यांची जबाबदारी सांभाळली.',
        educationAndCareer:
          'सहकार चळवळीतून सार्वजनिक जीवनात प्रवेश करत त्यांनी पुणे जिल्हा मध्यवर्ती सहकारी बँक (PDCC) आणि विविध सहकारी संस्थांचे नेतृत्व केले. १९९१ मध्ये ते प्रथम लोकसभेवर निवडून आले आणि नंतर बारामती विधानसभा मतदारसंघातून सातत्याने निवडून येत राहिले. राज्याचे अर्थ व नियोजन मंत्री आणि उपमुख्यमंत्री म्हणून त्यांनी अनेक राज्य अर्थसंकल्प सादर केले.',
        majorAchievements: [
          'महाराष्ट्राचे उपमुख्यमंत्री व अर्थमंत्री म्हणून विकास नियोजन व अर्थसंकल्पीय तरतुदींचे व्यवस्थापन.',
          'जलसंपदा, सिंचन कालवे, ग्रामीण रस्ते व ग्रामीण विद्युतीकरण या क्षेत्रांतील पायाभूत कामांना वेग.',
          'महात्मा जोतीराव फुले शेतकरी कर्जमुक्ती योजना २०१९ व नियमित कर्जफेड करणाऱ्या शेतकऱ्यांसाठी प्रोत्साहनपर तरतुदींची अर्थसंकल्पीय अंमलबजावणी.',
          'राज्यातील सहकारी साखर कारखाने, दूध संघ व जिल्हा सहकारी बँकांच्या बळकटीकरणात सक्रिय भूमिका.',
        ],
        agricultureContributions: [
          'सिंचन प्रकल्प, कालवे आणि जलसंधारण योजनांद्वारे शेतीसाठी पाण्याची उपलब्धता वाढविण्यावर भर.',
          'अल्प व मध्यम मुदतीच्या पीक कर्जावरील व्याज सवलत, सहकारी पतसंस्था आणि कृषी बाजार समित्यांना पाठबळ.',
          'ऊस, फलोत्पादन व दुग्ध व्यवसायाशी संबंधित कृषी प्रक्रिया उद्योगांच्या उभारणीस प्रोत्साहन.',
        ],
        ruralDevelopmentContributions: [
          'ग्रामविकास व अर्थ खात्याच्या माध्यमातून ग्रामीण रस्ते, पाणीपुरवठा योजना, ग्रामपंचायत इमारती व वीज पुरवठा पायाभूत सुविधांचा विस्तार.',
          'ग्रामीण रोजगार आणि सहकार क्षेत्रातील आर्थिक स्थैर्यासाठी राज्य अर्थसंकल्पात तरतुदी.',
        ],
        schemesAndInitiatives: [
          'महात्मा जोतीराव फुले शेतकरी कर्जमुक्ती योजना, २०१९: महाराष्ट्र शासनाने पात्र शेतकऱ्यांच्या थकीत पीक कर्जाचा बोजा कमी करण्यासाठी राबविलेली राज्यस्तरीय कर्जमुक्ती योजना.',
          '२०२० च्या महाराष्ट्र राज्य अर्थसंकल्पातील ₹२२,००० कोटींची तरतूद: अर्थमंत्री म्हणून सादर केलेल्या २०२०–२१ च्या अर्थसंकल्पात शेतकरी कर्जमुक्ती कार्यक्रमासाठी ₹२२,००० कोटी रुपयांची तरतूद अधोरेखित करण्यात आली.',
          'नियमित पीक कर्ज परतफेड करणाऱ्या शेतकऱ्यांसाठी ₹५०,००० प्रोत्साहन: राज्य सरकारच्या योजनेतील अटी व शर्तींच्या अधीन राहून नियमित कर्जफेड करणाऱ्या पात्र शेतकऱ्यांसाठी ₹५०,००० प्रोत्साहनपर लाभ जाहीर करण्यात आला.',
        ],
        timeline: [
          {
            year: '१९९१',
            title: 'संसदीय व राज्य विधिमंडळ प्रवेश',
            description: 'लोकसभा सदस्य म्हणून निवड आणि त्यानंतर बारामती विधानसभा मतदारसंघातून सातत्यपूर्ण प्रतिनिधित्व.',
          },
          {
            year: '१९९९–२०१४',
            title: 'सिंचन, ग्रामविकास व अर्थ खाते',
            description: 'महाराष्ट्र शासनातील कृषी, जलसंपदा, ग्रामविकास, ऊर्जा व अर्थ मंत्रालयांची जबाबदारी.',
          },
          {
            year: '२०१९–२०२०',
            title: 'शेतकरी कर्जमुक्ती योजना व अर्थसंकल्पीय तरतूद',
            description: 'महात्मा जोतीराव फुले शेतकरी कर्जमुक्ती योजना २०१९ ची अंमलबजावणी आणि २०२० च्या राज्य अर्थसंकल्पात ₹२२,००० कोटी तरतूद व नियमित कर्जफेड करणाऱ्या पात्र शेतकऱ्यांसाठी ₹५०,००० प्रोत्साहन जाहीर.',
          },
          {
            year: '२०२३–२०२५',
            title: 'उपमुख्यमंत्री व अर्थमंत्री कार्यकाळ',
            description: 'महाराष्ट्राच्या पायाभूत सुविधा, सिंचन आणि कृषी विषयक राज्य अर्थसंकल्पांची मांडणी.',
          },
        ],
        legacyAndLessons:
          'वेळेचे काटेकोर नियोजन, प्रशासकीय कार्यतत्परता आणि सिंचन व ग्रामीण पायाभूत सुविधांवर लक्ष केंद्रित केल्यास शेती व ग्रामविकासाला ठोस गती मिळू शकते, ही स्वर्गीय अजितदादा पवार यांच्या कार्यातून मिळणारी ओळख आहे.',
        sources: [
          'महाराष्ट्र शासन वित्त विभाग — राज्य अर्थसंकल्प २०२०–२१ दस्तऐवज व अर्थसंकल्पीय भाषण',
          'माहिती व जनसंपर्क महासंचालनालय (DGIPR), महाराष्ट्र शासन',
          'महाराष्ट्र विधानमंडळ अधिकृत सदस्य नोंदी',
        ],
      },
      hi: {
        name: 'स्वर्गीय अजितदादा पवार',
        title: 'महाराष्ट्र के कृषि एवं ग्रामीण विकास में योगदानकर्ता',
        eraOrLifespan: '1959 – 2026 · महाराष्ट्र के पूर्व उपमुख्यमंत्री एवं वित्त मंत्री',
        shortIntro:
          'महाराष्ट्र के उपमुख्यमंत्री व वित्त मंत्री के रूप में राज्य बजट नियोजन, सिंचाई, ग्रामीण अवसंरचना और किसान ऋण राहत योजनाओं के क्रियान्वयन में योगदान देने वाले राजनेता।',
        fullBackground:
          'स्वर्गीय अजितदादा पवार का जन्म 22 जुलाई 1959 को अहमदनगर जिले के देवलाली प्रवरा में हुआ। महाराष्ट्र विधानसभा के दीर्घकालिक सदस्य रहते हुए उन्होंने महाराष्ट्र के उपमुख्यमंत्री, वित्त व नियोजन मंत्री तथा जल संसाधन (सिंचाई), ग्रामीण विकास, कृषि व ऊर्जा विभागों का दायित्व संभाला।',
        educationAndCareer:
          'सहकारिता क्षेत्र से सार्वजनिक जीवन की शुरुआत करते हुए उन्होंने पुणे जिला मध्यवर्ती सहकारी बैंक (PDCC) और अनेक सहकारी संस्थाओं में कार्य किया। 1991 में वे लोकसभा सदस्य चुने गए और उसके बाद बारामती विधानसभा क्षेत्र से लगातार निर्वाचित होते रहे। राज्य के वित्त मंत्री और उपमुख्यमंत्री के रूप में उन्होंने कई राज्य बजट प्रस्तुत किए।',
        majorAchievements: [
          'महाराष्ट्र के उपमुख्यमंत्री व वित्त मंत्री के रूप में राज्य के विकास नियोजन और बजट प्रबंधन का नेतृत्व।',
          'सिंचाई परियोजनाओं, नहर विकास, ग्रामीण सड़कों और ग्रामीण विद्युतीकरण के विस्तार में योगदान।',
          'महात्मा जोतिराव फुले शेतकरी कर्जमुक्ति योजना 2019 तथा नियमित ऋण चुकाने वाले पात्र किसानों हेतु प्रोत्साहन प्रावधानों का बजट क्रियान्वयन।',
          'महाराष्ट्र की सहकारी चीनी मिलों, दुग्ध संघों व सहकारी बैंकों के सुदृढ़ीकरण में सक्रिय भूमिका।',
        ],
        agricultureContributions: [
          'सिंचाई बांधों, नहरों और जल संरक्षण कार्यों द्वारा कृषि के लिए जल उपलब्धता बढ़ाने पर जोर।',
          'सहकारी फसल ऋण व्यवस्था, ब्याज सहायता और कृषि उपज बाजार समितियों के बुनियादी ढांचे को प्रोत्साहन।',
          'गन्ना, बागवानी और कृषि-प्रसंस्करण आधारित ग्रामीण अर्थव्यवस्था को सहयोग।',
        ],
        ruralDevelopmentContributions: [
          'ग्रामीण सड़कों, पेयजल परियोजनाओं, ग्राम पंचायत अवसंरचना और ग्रामीण बिजली वितरण में सुधार।',
          'राज्य बजट के माध्यम से कृषि और ग्रामीण सार्वजनिक निर्माण परियोजनाओं के लिए संसाधन आवंटन।',
        ],
        schemesAndInitiatives: [
          'महात्मा जोतिराव फुले शेतकरी कर्जमुक्ति योजना, 2019: महाराष्ट्र सरकार द्वारा पात्र किसानों को फसल ऋण बकाया से राहत प्रदान करने हेतु लागू की गई राज्य योजना।',
          '2020 के महाराष्ट्र बजट में ₹22,000 करोड़ का प्रावधान: वित्त मंत्री के रूप में प्रस्तुत 2020–21 के राज्य बजट में किसान ऋण माफी कार्यक्रम के लिए ₹22,000 करोड़ के आवंटन का उल्लेख किया गया।',
          'नियमित फसल ऋण चुकाने वाले किसानों के लिए ₹50,000 प्रोत्साहन: योजना की पात्रता शर्तों के अधीन समय पर फसल ऋण चुकाने वाले पात्र किसानों के लिए ₹50,000 प्रोत्साहन राशि की घोषणा की गई।',
        ],
        timeline: [
          {
            year: '1991',
            title: 'संसद एवं विधानसभा में प्रवेश',
            description: 'लोकसभा चुनाव में विजय के पश्चात बारामती विधानसभा क्षेत्र से निरंतर प्रतिनिधित्व।',
          },
          {
            year: '1999–2014',
            title: 'सिंचाई, ग्राम विकास व वित्त विभाग',
            description: 'महाराष्ट्र सरकार में जल संसाधन, ग्रामीण विकास, ऊर्जा एवं वित्त मंत्रालयों का संचालन।',
          },
          {
            year: '2019–2020',
            title: 'किसान ऋण माफी एवं बजट प्रावधान',
            description: 'महात्मा जोतिराव फुले शेतकरी कर्जमुक्ति योजना 2019 का क्रियान्वयन तथा 2020 के राज्य बजट में ₹22,000 करोड़ प्रावधान और पात्र नियमित ऋणदाताओं हेतु ₹50,000 प्रोत्साहन।',
          },
          {
            year: '2023–2025',
            title: 'उपमुख्यमंत्री एवं वित्त मंत्री',
            description: 'महाराष्ट्र की ग्रामीण अवसंरचना, सिंचाई और कृषि विकास हेतु राज्य बजटों की प्रस्तुति।',
          },
        ],
        legacyAndLessons:
          'प्रशासनिक तत्परता, सिंचाई संसाधनों का विस्तार और समयबद्ध ग्रामीण अवसंरचना विकास कृषि अर्थव्यवस्था को सुदृढ़ बनाने में महत्वपूर्ण भूमिका निभाते हैं।',
        sources: [
          'वित्त विभाग, महाराष्ट्र शासन — राज्य बजट 2020–21 दस्तावेज़ एवं बजट भाषण',
          'सूचना एवं जनसंपर्क महानिदेशालय (DGIPR), महाराष्ट्र सरकार',
          'महाराष्ट्र विधानमंडल आधिकारिक सदस्य विवरण',
        ],
      },
      en: {
        name: 'Late Ajitdada Pawar',
        title: "Contributor to Maharashtra's Agriculture and Rural Development",
        eraOrLifespan: '1959 – 2026 · Former Deputy Chief Minister & Finance Minister of Maharashtra',
        shortIntro:
          'Veteran Maharashtra administrator who served as Deputy Chief Minister and Finance Minister, steering state budgets, irrigation works, rural infrastructure, and state farmer loan-relief allocations.',
        fullBackground:
          'Late Ajitdada Pawar was born on 22 July 1959 in Deolali Pravara, Ahmednagar district, Maharashtra. A longtime legislator from Baramati, he served multiple terms as Deputy Chief Minister and Finance & Planning Minister of Maharashtra, alongside earlier ministerial charges including Water Resources (Irrigation), Agriculture, Rural Development, and Energy.',
        educationAndCareer:
          'Beginning his public service in cooperative institutions such as the Pune District Central Cooperative Bank (PDCC), he was elected to the Lok Sabha in 1991 and went on to serve consecutively in the Maharashtra Legislative Assembly. Across his tenures as Finance Minister and Deputy Chief Minister, he presented multiple state budgets shaping agricultural, irrigation, and rural infrastructure spending.',
        majorAchievements: [
          'Guided Maharashtra state budgets and development planning across multiple terms as Deputy Chief Minister and Finance Minister.',
          'Accelerated capital outlays for state irrigation projects, water conservation, rural roads, and agricultural electricity distribution.',
          'Oversaw state budgetary allocations for the Mahatma Jyotirao Phule Shetkari Karjmukti Yojana, 2019.',
          'Strengthened cooperative banks, sugar mills, and rural agro-industrial networks across Maharashtra.',
        ],
        agricultureContributions: [
          'Prioritized canal irrigation networks, minor irrigation works, and water resources planning for drought-prone rural regions.',
          'Supported cooperative crop-credit channels, interest subvention mechanisms, and APMC market infrastructure.',
          'Encouraged allied agricultural growth in sugarcane, horticulture, and dairy value chains.',
        ],
        ruralDevelopmentContributions: [
          'Directed state public-works funding toward rural roads, village water supply systems, Gram Panchayat facilities, and rural power feeders.',
          'Focused on administrative follow-through and timely fiscal releases for district-level rural development projects.',
        ],
        schemesAndInitiatives: [
          'Mahatma Jyotirao Phule Shetkari Karjmukti Yojana, 2019: Farmer crop-loan waiver programme implemented by the Government of Maharashtra to relieve eligible farmers of overdue crop loans.',
          '₹22,000 Crore Budget Provision (2020 Maharashtra Budget): The 2020 Maharashtra State Budget presented during his tenure as Finance Minister highlighted a ₹22,000 crore provision for the state farmer loan-waiver programme.',
          '₹50,000 Regular-Repayment Incentive: A ₹50,000 incentive was announced for eligible farmers who regularly repaid their crop loans, subject to government scheme conditions and eligibility criteria.',
        ],
        timeline: [
          {
            year: '1991',
            title: 'Entry into Parliament & State Assembly',
            description: 'Elected to the Lok Sabha and subsequently began long-standing representation of Baramati in the Maharashtra Legislative Assembly.',
          },
          {
            year: '1999–2014',
            title: 'Irrigation, Rural Development & Finance Portfolios',
            description: 'Held key state cabinet portfolios overseeing water resources, rural infrastructure, energy, and state finance.',
          },
          {
            year: '2019–2020',
            title: 'State Loan Waiver & 2020 Budget Allocation',
            description: 'Implementation of the Mahatma Jyotirao Phule Shetkari Karjmukti Yojana, 2019, ₹22,000 crore allocation highlighted in the 2020 Maharashtra Budget, and ₹50,000 incentive for eligible regular loan repayers.',
          },
          {
            year: '2023–2025',
            title: 'Deputy Chief Minister & Finance Minister',
            description: 'Presented state budgets directing funds toward irrigation, farmer welfare programmes, and rural connectivity.',
          },
        ],
        legacyAndLessons:
          'Late Ajitdada Pawar’s administrative legacy highlights the impact of disciplined state budgeting, water-resource infrastructure, and cooperative institution support on rural livelihoods.',
        sources: [
          'Finance Department, Government of Maharashtra — State Budget 2020–21 Documents & Budget Speech',
          'Directorate General of Information and Public Relations (DGIPR), Government of Maharashtra',
          'Maharashtra Legislature Official Member Records',
        ],
      },
    },
  },
];
