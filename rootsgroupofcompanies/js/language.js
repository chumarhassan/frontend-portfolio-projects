// ============================================
// LANGUAGE SWITCHER MODULE
// ============================================

const UI_TRANSLATIONS = {
  en: {
    // Navbar
    home: 'Home',
    about: 'About',
    our_businesses: 'Our Businesses',
    services: 'Services',
    sustainability: 'Sustainability',
    careers: 'Careers',
    contact: 'Contact',
    contact_us: 'Contact Us',

    // Footer
    our_companies: 'Our Companies',
    quick_links: 'Quick Links',
    contact_info: 'Contact',
    about_us: 'About Us',
    sitemap: 'Sitemap',

    // Form messages
    form_required: 'This field is required.',
    form_invalid_email: 'Please enter a valid email address.',
    form_message_sent: 'Message Sent!'
  },
  nl: {
    // Navbar
    home: 'Home',
    about: 'Over ons',
    our_businesses: 'Onze bedrijven',
    services: 'Diensten',
    sustainability: 'Duurzaamheid',
    careers: 'Vacatures',
    contact: 'Contact',
    contact_us: 'Contact opnemen',

    // Footer
    our_companies: 'Onze bedrijven',
    quick_links: 'Snelle links',
    contact_info: 'Contact',
    about_us: 'Over ons',
    sitemap: 'Sitemap',

    // Form messages
    form_required: 'Dit veld is verplicht.',
    form_invalid_email: 'Voer een geldig e-mailadres in.',
    form_message_sent: 'Bericht verzonden!'
  }
};

const COMMON_NL_TEXT_TRANSLATIONS = {
  'About': 'Over ons',
  'About Us': 'Over ons',
  'Address': 'Adres',
  'Address:': 'Adres:',
  'All Services': 'Alle diensten',
  'Apply Now': 'Solliciteer nu',
  'Benefits': 'Voordelen',
  'Book a Cleaning': 'Boek een schoonmaak',
  'Book Now': 'Boek nu',
  'Browse Categories': 'Bekijk categorieen',
  'Business Hours': 'Openingstijden',
  'Careers': 'Vacatures',
  'Careers - Join Our Growing Team | Roots Group': 'Vacatures - Kom werken bij ons groeiende team | Roots Group',
  'Career Opportunities': 'Carrierekansen',
  'Cleaning Services': 'Schoonmaakdiensten',
  'Close': 'Sluiten',
  'Commercial': 'Commercieel',
  'Commercial Cleaning': 'Commerciele schoonmaak',
  'Complete Service Portfolio': 'Volledig dienstenportfolio',
  'Connect With Us': 'Kom met ons in contact',
  'Contact': 'Contact',
  'Contact Information': 'Contactgegevens',
  'Contact Our Companies Directly': 'Neem direct contact op met onze bedrijven',
  'Contact Us': 'Contact opnemen',
  'Contact Us Today': 'Neem vandaag contact op',
  'Customer Reviews': 'Klantbeoordelingen',
  'Direct Lines': 'Directe lijnen',
  'Email': 'E-mail',
  'Email:': 'E-mail:',
  'Explore Our Companies': 'Ontdek onze bedrijven',
  'Explore Our Store': 'Ontdek onze winkel',
  'Explore Services': 'Ontdek diensten',
  'FAQ': 'FAQ',
  'Facility Management': 'Facilitair beheer',
  'Find Us': 'Vind ons',
  'Follow Us': 'Volg ons',
  'Fresh & Frozen': 'Vers en diepvries',
  'Get In Touch': 'Neem contact op',
  'Get a Free Quote': 'Vraag een gratis offerte aan',
  'Get Quote': 'Offerte aanvragen',
  'Get a free quote today and experience the Arbexo difference.': 'Vraag vandaag nog een gratis offerte aan en ervaar het verschil van Arbexo.',
  'Global Food Retail': 'Internationale foodretail',
  'Healthy Snacks': 'Gezonde snacks',
  'Holding Company': 'Holdingmaatschappij',
  'Home': 'Home',
  'Hours:': 'Openingstijden:',
  'Industrial': 'Industrieel',
  'Industrial Cleaning': 'Industriele schoonmaak',
  'Learn About Us': 'Meer over ons',
  'Learn More': 'Meer info',
  'Learn More About Us': 'Meer over ons',
  "Let's Talk": 'Laten we praten',
  'Monday - Friday: 9:00 - 18:00': 'Maandag - vrijdag: 9:00 - 18:00',
  'Mon-Fri 09:00-17:00': 'Ma-vr 09:00-17:00',
  'Mon-Fri - 09:00-17:00': 'Ma-vr - 09:00-17:00',
  'Mon - Fri - 09:00 - 17:00': 'Ma-vr - 09:00 - 17:00',
  "Mom's Natural Foods": "Mom's Natural Foods",
  "Mom's Natural Foods - Homemade Granola & Healthy Snacks | Roots Group": "Mom's Natural Foods - Huisgemaakte granola & gezonde snacks | Roots Group",
  "Mom's Natural Foods - Wholesome Goodness": "Mom's Natural Foods - Pure goedheid",
  'Natural': 'Natuurlijk',
  'Natural Foods (Mom\'s Natural)': 'Natuurlijke voeding (Mom\'s Natural)',
  'Office Address': 'Kantooradres',
  'Opening Hours': 'Openingstijden',
  'Organic': 'Biologisch',
  'Organic Health Foods': 'Biologische gezondheidsvoeding',
  'Our Businesses': 'Onze bedrijven',
  'Our Businesses | Roots Group of Companies': 'Onze bedrijven | Roots Group of Companies',
  'Our Companies': 'Onze bedrijven',
  'Our Location': 'Onze locatie',
  'Our Portfolio': 'Ons portfolio',
  'Our Services': 'Onze diensten',
  'Partnership Inquiry': 'Aanvraag voor samenwerking',
  'Phone': 'Telefoon',
  'Phone:': 'Telefoon:',
  'Professional Staffing': 'Professionele personeelsdiensten',
  'Quick Access': 'Snelle toegang',
  'Quick Links': 'Snelle links',
  'Reach Out Directly': 'Neem direct contact op',
  'Request a Quote': 'Offerte aanvragen',
  'Residential': 'Residentieel',
  'Residential Cleaning': 'Schoonmaak voor woningen',
  'Roots Clean Up': 'Roots Clean Up',
  'Roots Services': 'Roots Services',
  'Saturday: 10:00 - 14:00': 'Zaterdag: 10:00 - 14:00',
  'Select a topic...': 'Kies een onderwerp...',
  'Send Message': 'Bericht verzenden',
  'Send a Message': 'Stuur een bericht',
  'Services': 'Diensten',
  'Shop Now': 'Nu winkelen',
  'Sitemap': 'Sitemap',
  'Sunday: Closed': 'Zondag: Gesloten',
  'Sustainability': 'Duurzaamheid',
  'Team Members': 'Teamleden',
  'Testimonials': 'Testimonials',
  'Toggle menu': 'Menu openen',
  'View All Companies': 'Bekijk alle bedrijven',
  'View All Services': 'Bekijk alle diensten',
  'View Careers': 'Bekijk vacatures',
  'View Products': 'Bekijk producten',
  'Visit Website': 'Bezoek website',
  'What Our Clients Say': 'Wat onze klanten zeggen',
  'What Our Customers Say': 'Wat onze klanten zeggen',
  'What Employees Say': 'Wat medewerkers zeggen',
  'Website': 'Website',
  'WhatsApp': 'WhatsApp',
  'Why Choose Us': 'Waarom voor ons kiezen',
  'Why Roots Group': 'Waarom Roots Group',
  'Why Work With Us': 'Waarom bij ons werken',
  'Work on electrical installations, solar panel systems, and EV charging infrastructure.': 'Werk aan elektrische installaties, zonnepanelen en laadinfrastructuur voor elektrische voertuigen.',
  'Your name': 'Uw naam',
  'you@example.com': 'u@example.com',
  'Your company name': 'Uw bedrijfsnaam',
  'How can we help you?': 'Hoe kunnen wij u helpen?',
  '© 2026 Roots Group of Companies. All Rights Reserved.': '© 2026 Roots Group of Companies. Alle rechten voorbehouden.',
  'Previous testimonial': 'Vorige testimonial',
  'Next testimonial': 'Volgende testimonial',
  'Chat on WhatsApp': 'Chat op WhatsApp',
  'Roots Group Office Location': 'Kantoorlocatie van Roots Group',
  'Team collaboration': 'Teamsamenwerking',
  'Professional team meeting': 'Professionele teamvergadering',
  'Professional cleaning': 'Professionele schoonmaak',
  'Cleaning team': 'Schoonmaakteam',
  'Technical services': 'Technische diensten',
  'Professional technician': 'Professionele technicus',
  'Healthy granola bowl': 'Gezonde kom granola',
  'Premium food products': 'Premium voedselproducten',
  'Sustainable future': 'Duurzame toekomst',
  'Green future': 'Groene toekomst',
  'Roots Group of Companies': 'Roots Group of Companies',
  'Building Better Lives - Across Every Service': 'Wij bouwen aan een beter leven - in elke dienst',
  'Our Companies': 'Onze bedrijven',
  'About Us - Our Story | Roots Group of Companies': 'Over ons - Ons verhaal | Roots Group of Companies',
  'Contact Us - Get In Touch | Roots Group': 'Contact - Neem contact op | Roots Group',
  'Our Services - Complete Solutions Across Industries | Roots Group': 'Onze diensten - Complete oplossingen in meerdere sectoren | Roots Group',
  'Sustainability - Our Green Commitment | Roots Group': 'Duurzaamheid - Onze groene belofte | Roots Group',
  'Visit arbexo.nl': 'Bezoek arbexo.nl',
  'Visit rootscleanup.nl': 'Bezoek rootscleanup.nl',
  'Visit rootsservices.nl': 'Bezoek rootsservices.nl'
};

const INDEX_NL_TEXT_TRANSLATIONS = {
  'Roots Group of Companies | Cleaning, Facility Management & Food - Amsterdam': 'Roots Group of Companies | Schoonmaak, facilitair beheer & food - Amsterdam',
  'Welcome to Roots Group': 'Welkom bij Roots Group',
  'One Group. Five Businesses. Infinite Possibilities.': 'Een groep. Vijf bedrijven. Eindeloze mogelijkheden.',
  'From spotless spaces to global flavors - Roots Group of Companies is building better lives across the Netherlands.': 'Van vlekkeloze ruimtes tot wereldse smaken - Roots Group of Companies bouwt aan een beter leven in heel Nederland.',
  '5+ Companies': '5+ bedrijven',
  '100+ Satisfied Clients': '100+ tevreden klanten',
  '57+ Team Members': '57+ teamleden',
  '6+ Years Experience': '6+ jaar ervaring',
  '100% Satisfaction Guarantee': '100% tevredenheidsgarantie',
  'Amsterdam Based': 'Gevestigd in Amsterdam',
  'Our Impact': 'Onze impact',
  'Building Trust Through Numbers': 'Vertrouwen opbouwen met cijfers',
  'Companies': 'Bedrijven',
  'Happy Clients': 'Tevreden klanten',
  'Years Experience': 'Jaar ervaring',
  'Discover Our Businesses': 'Ontdek onze bedrijven',
  'Five diverse companies united by a commitment to quality, sustainability, and exceptional service. Each business operates independently while benefiting from the resources and expertise of our group.': 'Vijf uiteenlopende bedrijven, verbonden door kwaliteit, duurzaamheid en uitzonderlijke service. Elk bedrijf werkt zelfstandig en profiteert tegelijk van de middelen en expertise van onze groep.',
  'Your Reliable Cleaning Partner - Arbexo delivers professional cleaning services across all environments, from cozy homes to sprawling industrial facilities. With 57+ dedicated professionals and 100% eco-certified products, we ensure spotless results in residential, commercial, industrial, stadium, hospital, and warehouse settings.': 'Uw betrouwbare schoonmaakpartner - Arbexo levert professionele schoonmaakdiensten in elke omgeving, van woningen tot grote industriele locaties. Met 57+ toegewijde professionals en 100% eco-gecertificeerde producten zorgen wij voor vlekkeloze resultaten in woningen, kantoren, industrie, stadions, ziekenhuizen en magazijnen.',
  '98% Client Retention': '98% klantbehoud',
  'A Spotless Reputation Every Time - Founded in 2019, Roots Clean Up has earned an impressive 98% client retention rate by delivering consistent, high-quality residential and commercial cleaning services. Our eco-conscious approach means your spaces are cleaned thoroughly without harming the environment.': 'Altijd een vlekkeloze reputatie - Sinds de oprichting in 2019 heeft Roots Clean Up een indrukwekkend klantbehoud van 98% bereikt met consequente schoonmaak van hoge kwaliteit voor woningen en bedrijven. Onze milieubewuste aanpak zorgt voor grondige reiniging zonder schade aan het milieu.',
  'Certified Installation & Flawless Operations - Your complete facility management partner with expertise in HVAC installation and maintenance, electrical systems, solar energy solutions, plumbing, and industrial cleaning. With over 1.1 million service hours completed, we keep your facilities running at peak efficiency.': 'Gecertificeerde installatie en vlekkeloze uitvoering - Uw complete partner voor facilitair beheer met expertise in HVAC-installatie en onderhoud, elektrische systemen, zonne-energie, loodgieterswerk en industriele schoonmaak. Met meer dan 1,1 miljoen service-uren houden wij uw locaties maximaal efficient.',
  'Electrical': 'Elektrisch',
  'Solar': 'Zonne-energie',
  '1.1M+ Service Hours': '1,1M+ service-uren',
  'Authentic Global Flavors Delivered to Your Door - Bringing the world\'s cuisines to Dutch households through our comprehensive e-commerce platform. Discover authentic subcontinental spices, Korean delicacies, Chinese specialties, Japanese ingredients, and fresh/frozen products with convenient free delivery on orders over EUR35.': 'Authentieke wereldsmaken bij u thuis bezorgd - Via ons complete e-commerceplatform brengen wij wereldkeukens naar Nederlandse huishoudens. Ontdek authentieke subcontinentale kruiden, Koreaanse delicatessen, Chinese specialiteiten, Japanse ingredienten en verse/diepvriesproducten met gratis levering vanaf EUR35.',
  'Subcontinental': 'Subcontinentaal',
  'Asian Foods': 'Aziatische voeding',
  'Free Delivery EUR35+': 'Gratis levering vanaf EUR35',
  'Wholesome Natural Foods For A Healthy Life - Crafted with love and care, our 100% organic granolas and healthy snacks contain only natural ingredients with zero artificial preservatives, additives, or refined sugars. Perfect for health-conscious families who believe in nourishing their bodies with pure, wholesome goodness.': 'Pure natuurlijke voeding voor een gezond leven - Onze 100% biologische granola\'s en gezonde snacks worden met liefde gemaakt en bevatten alleen natuurlijke ingredienten, zonder kunstmatige conserveermiddelen, toevoegingen of geraffineerde suikers. Ideaal voor gezondheidsbewuste gezinnen die kiezen voor pure, voedzame kwaliteit.',
  'Gluten-Free Options': 'Glutenvrije opties',
  '100% Organic Certified': '100% biologisch gecertificeerd',
  'Popular Services & Products': 'Populaire diensten en producten',
  'Explore our most requested services and bestselling products across all five companies.': 'Ontdek onze meest gevraagde diensten en bestverkochte producten binnen alle vijf bedrijven.',
  'Home Cleaning': 'Huisschoonmaak',
  'Professional residential cleaning services by Arbexo. Weekly, bi-weekly, or one-time deep cleaning.': 'Professionele schoonmaak voor woningen door Arbexo. Wekelijks, tweewekelijks of eenmalige dieptereiniging.',
  'HVAC Installation': 'HVAC-installatie',
  'Expert heating, ventilation & AC installation by certified Roots Services technicians.': 'Deskundige installatie van verwarming, ventilatie en airconditioning door gecertificeerde technici van Roots Services.',
  'Asian Groceries': 'Aziatische boodschappen',
  'Authentic Asian ingredients delivered fresh. Korean, Chinese, Japanese & more at Uni Foods.': 'Authentieke Aziatische ingredienten vers geleverd. Koreaans, Chinees, Japans en meer bij Uni Foods.',
  'Organic Granola': 'Biologische granola',
  '100% organic, handcrafted granola with no artificial ingredients from Mom\'s Natural Foods.': '100% biologische, ambachtelijke granola zonder kunstmatige ingredienten van Mom\'s Natural Foods.',
  'Office Cleaning': 'Kantoorschoonmaak',
  'Comprehensive commercial cleaning for offices, retail spaces, and business centers.': 'Uitgebreide schoonmaak voor kantoren, winkels en bedrijfscentra.',
  'Solar Solutions': 'Zonne-oplossingen',
  'Sustainable solar panel installation and maintenance for homes and businesses.': 'Duurzame installatie en onderhoud van zonnepanelen voor woningen en bedrijven.',
  'Industrial Cleaning': 'Industriele schoonmaak',
  'Heavy-duty cleaning for warehouses, factories, and production facilities.': 'Zware schoonmaak voor magazijnen, fabrieken en productielocaties.',
  'Explore our complete range of professional services across all five companies.': 'Ontdek ons volledige aanbod van professionele diensten binnen alle vijf bedrijven.',
  'Our Values': 'Onze waarden',
  'What We Stand For': 'Waar wij voor staan',
  'Our core values guide every decision we make, from how we treat our employees to how we serve our clients. These principles have been the foundation of our growth since 2019.': 'Onze kernwaarden sturen elke beslissing die wij nemen, van de manier waarop wij met medewerkers omgaan tot de manier waarop wij klanten bedienen. Deze principes vormen sinds 2019 de basis van onze groei.',
  'Sustainability First': 'Duurzaamheid eerst',
  'Every business in our group prioritizes eco-friendly practices. From certified green cleaning products and solar energy installations to organic food sourcing and recyclable packaging - we believe business success should never come at the planet\'s expense.': 'Elk bedrijf binnen onze groep geeft prioriteit aan milieuvriendelijke werkwijzen. Van gecertificeerde groene schoonmaakproducten en zonne-energie tot biologische inkoop en recyclebare verpakkingen - wij vinden dat zakelijk succes nooit ten koste mag gaan van de planeet.',
  'People-Centered': 'Mensgericht',
  'We invest in our team\'s growth and well-being because we know that happy employees deliver exceptional service. With 57+ professionals across our companies, we offer fair wages, professional development, and a supportive work environment.': 'Wij investeren in de groei en het welzijn van ons team, omdat tevreden medewerkers uitzonderlijke service leveren. Met 57+ professionals in onze bedrijven bieden wij eerlijke lonen, professionele ontwikkeling en een ondersteunende werkomgeving.',
  'Excellence Always': 'Altijd excellentie',
  'With rigorous quality standards across all five companies, we guarantee 100% satisfaction in every service we deliver. Our 98% client retention rate speaks to our commitment to exceeding expectations every single time.': 'Met strenge kwaliteitsnormen in alle vijf bedrijven garanderen wij 100% tevredenheid bij elke dienst die wij leveren. Ons klantbehoud van 98% laat zien hoe sterk wij inzetten op het overtreffen van verwachtingen.',
  'Integrity & Trust': 'Integriteit en vertrouwen',
  'Transparency and honesty are non-negotiable. We build long-term relationships with our clients through clear communication, fair pricing, and always delivering on our promises. Your trust is our most valued asset.': 'Transparantie en eerlijkheid zijn voor ons niet onderhandelbaar. Wij bouwen langdurige relaties op met klanten via duidelijke communicatie, eerlijke prijzen en het nakomen van onze beloften. Uw vertrouwen is ons waardevolste bezit.',
  'Innovation & Efficiency': 'Innovatie en efficientie',
  'We continuously seek better ways to serve our clients. Whether it\'s adopting new cleaning technologies, implementing smart building systems, or streamlining food delivery logistics - innovation drives our competitive edge.': 'Wij zoeken voortdurend naar betere manieren om onze klanten te bedienen. Of het nu gaat om nieuwe schoonmaaktechnologie, slimme gebouwsystemen of efficientere voedsellogistiek - innovatie versterkt ons voordeel.',
  'Community Impact': 'Impact op de gemeenschap',
  'As an Amsterdam-based company, we\'re committed to positively impacting our local community. From creating employment opportunities to supporting local initiatives, we believe in giving back to the neighborhoods we serve.': 'Als bedrijf uit Amsterdam zetten wij ons in voor een positieve impact op onze lokale gemeenschap. Van het creeren van werkgelegenheid tot het ondersteunen van lokale initiatieven - wij geloven in teruggeven aan de wijken die wij bedienen.',
  'The Roots Group Difference': 'Het verschil van Roots Group',
  'With dozens of service providers in the Netherlands, you might wonder what sets Roots Group apart. The answer lies in our integrated approach and unwavering commitment to excellence.': 'Met tientallen dienstverleners in Nederland vraagt u zich misschien af wat Roots Group onderscheidt. Het antwoord ligt in onze integrale aanpak en onze onwrikbare focus op kwaliteit.',
  'As a diversified holding group, we offer comprehensive solutions under one roof. Need professional cleaning? Try': 'Als gediversifieerde holdinggroep bieden wij complete oplossingen onder een dak. Professionele schoonmaak nodig? Probeer',
  'or': 'of',
  '. Need facility maintenance?': '. Facilitair onderhoud nodig?',
  'has you covered. Looking for quality international groceries? Visit': 'staat voor u klaar. Op zoek naar internationale boodschappen van kwaliteit? Bezoek',
  '. Want healthy organic snacks?': '. Op zoek naar gezonde biologische snacks?',
  'delivers.': 'levert.',
  'One point of contact for multiple services': 'Een aanspreekpunt voor meerdere diensten',
  'Established track record since 2019': 'Bewezen staat van dienst sinds 2019',
  '100% satisfaction guarantee on all services': '100% tevredenheidsgarantie op alle diensten',
  'Eco-certified and sustainable practices': 'Eco-gecertificeerde en duurzame werkwijzen',
  'Responsive 24-hour support availability': 'Snelle ondersteuning, 24 uur beschikbaar',
  'Client Stories': 'Klantverhalen',
  'Real feedback from real clients across all our businesses.': 'Echte feedback van echte klanten in al onze bedrijven.',
  'Roots Clean Up has been maintaining our office for over two years. Their attention to detail and eco-friendly approach perfectly aligns with our company values. Highly recommended!': 'Roots Clean Up onderhoudt ons kantoor al meer dan twee jaar. Hun oog voor detail en milieuvriendelijke aanpak sluiten perfect aan op onze bedrijfswaarden. Zeer aanbevolen!',
  'Office Manager, Tech Startup Amsterdam': 'Office manager, tech-startup Amsterdam',
  'The team at Roots Services installed our entire HVAC system and continues to maintain it flawlessly. Their technical expertise and reliability are unmatched in Amsterdam.': 'Het team van Roots Services heeft ons volledige HVAC-systeem geinstalleerd en onderhoudt het nog steeds foutloos. Hun technische expertise en betrouwbaarheid zijn ongeevenaard in Amsterdam.',
  'Property Manager, Commercial Real Estate': 'Property manager, commercieel vastgoed',
  "Mom's Natural Foods granola has become a breakfast staple in our household. The quality is incredible - you can taste the difference real organic ingredients make.": "De granola van Mom's Natural Foods is een vaste waarde geworden in ons huishouden. De kwaliteit is geweldig - je proeft het verschil dat echte biologische ingredienten maken.",
  'Health & Wellness Blogger': 'Health & wellness blogger',
  'Uni Foods delivers authentic subcontinental groceries right to my door. The selection is amazing and the quality rivals specialty stores I used to drive an hour to reach!': 'Uni Foods levert authentieke subcontinentale boodschappen bij mij aan de deur. Het assortiment is geweldig en de kwaliteit doet niet onder voor speciaalzaken waar ik vroeger een uur voor reed.',
  'Home Chef, Rotterdam': 'Thuiskok, Rotterdam',
  'Ready to Work With a Group That Genuinely Cares?': 'Klaar om samen te werken met een groep die echt om u geeft?',
  'Whether you need spotless spaces, reliable facility management, or delicious natural foods - we\'re here to help.': 'Of u nu vlekkeloze ruimtes, betrouwbaar facilitair beheer of heerlijke natuurlijke voeding nodig heeft - wij staan voor u klaar.'
};

const ABOUT_NL_TEXT_TRANSLATIONS = {
  'About Roots Group of Companies': 'Over Roots Group of Companies',
  'Our Story': 'Ons verhaal',
  'From a single cleaning operation to a multi-company group - building better lives across the Netherlands since 2019.': 'Van een enkele schoonmaakactiviteit naar een groep met meerdere bedrijven - sinds 2019 bouwen wij aan een beter leven in heel Nederland.',
  'Our Beginning': 'Ons begin',
  'The Roots Group Story': 'Het verhaal van Roots Group',
  'What started as a passion for cleanliness and service excellence has grown into one of Amsterdam\'s most trusted service groups. Founded by Ch. Mursaleen with nothing but dedication and a vision, Roots Group of Companies began its journey in 2019 with a simple mission: to deliver uncompromising quality in everything we do.': 'Wat begon als een passie voor netheid en excellente service is uitgegroeid tot een van de meest vertrouwde dienstengroepen van Amsterdam. Roots Group of Companies werd in 2019 opgericht door Ch. Mursaleen, met niets meer dan toewijding en visie, en met een eenvoudige missie: compromisloze kwaliteit leveren in alles wat wij doen.',
  'Today, we\'ve expanded into five distinct businesses spanning professional cleaning, facility management, technical services, international food retail, and organic health foods. Each company operates with the same core values that defined our first day: integrity, excellence, and genuine care for our clients and community.': 'Vandaag zijn wij uitgegroeid tot vijf verschillende bedrijven op het gebied van professionele schoonmaak, facilitair beheer, technische diensten, internationale foodretail en biologische gezondheidsvoeding. Elk bedrijf werkt vanuit dezelfde kernwaarden die ons vanaf dag een hebben geleid: integriteit, kwaliteit en oprechte zorg voor onze klanten en gemeenschap.',
  'With over 57 dedicated professionals and 100+ satisfied clients across the Netherlands, we continue to grow while staying true to our roots - building better lives, one service at a time.': 'Met meer dan 57 toegewijde professionals en 100+ tevreden klanten in heel Nederland blijven wij groeien, terwijl wij trouw blijven aan onze roots - een beter leven opbouwen, dienst voor dienst.',
  'Our Journey': 'Onze reis',
  'Milestones That Define Us': 'Mijlpalen die ons kenmerken',
  'Roots Clean Up B.V. Founded': 'Oprichting van Roots Clean Up B.V.',
  'Ch. Mursaleen establishes the first cleaning company in Amsterdam, laying the foundation for the group.': 'Ch. Mursaleen richt het eerste schoonmaakbedrijf in Amsterdam op en legt daarmee de basis voor de groep.',
  'Expansion to Facility Management': 'Uitbreiding naar facilitair beheer',
  'Launch of Roots Services B.V., bringing HVAC, electrical, and full facility management to our portfolio.': 'Lancering van Roots Services B.V., waarmee HVAC, elektra en volledig facilitair beheer aan ons portfolio worden toegevoegd.',
  'Arbexo Goes Live': 'Arbexo gaat live',
  'Professional cleaning services expand with Arbexo, now employing 57+ dedicated professionals.': 'Professionele schoonmaakdiensten breiden uit met Arbexo, dat nu 57+ toegewijde professionals inzet.',
  'Food Ventures Launch': 'Lancering van foodbedrijven',
  'Uni Foods and Mom\'s Natural Foods enter the market, bringing global flavors and organic health foods to the Netherlands.': 'Uni Foods en Mom\'s Natural Foods betreden de markt en brengen wereldse smaken en biologische gezondheidsvoeding naar Nederland.',
  '1.1 Million Service Hours': '1,1 miljoen service-uren',
  'Roots Services B.V. reaches a major milestone, completing over 1.1 million service hours.': 'Roots Services B.V. bereikt een grote mijlpaal en voltooit meer dan 1,1 miljoen service-uren.',
  'Building the Future': 'De toekomst bouwen',
  'Continuing to grow while maintaining our commitment to quality, sustainability, and community.': 'Verder groeien terwijl wij onze toewijding aan kwaliteit, duurzaamheid en gemeenschap behouden.',
  'Leadership': 'Leiderschap',
  'Meet Our Founder': 'Ontmoet onze oprichter',
  'Founder & CEO, Roots Group of Companies': 'Oprichter & CEO, Roots Group of Companies',
  'With an unwavering vision to create employment opportunities while delivering exceptional service excellence, Chaudhary Mursaleen founded Roots Group of Companies in 2019. His passionate leadership and commitment to quality have been instrumental in transforming a single cleaning operation into a diversified portfolio of five successful businesses now serving hundreds of clients across the Netherlands.': 'Met een duidelijke visie om werkgelegenheid te creeren en tegelijk uitzonderlijke service te leveren, richtte Chaudhary Mursaleen in 2019 Roots Group of Companies op. Zijn gedreven leiderschap en focus op kwaliteit waren bepalend in de ontwikkeling van een enkel schoonmaakbedrijf naar een gediversifieerd portfolio van vijf succesvolle ondernemingen die nu honderden klanten in heel Nederland bedienen.',
  "Chaudhary's philosophy centers on integrity, sustainability, and genuine client care. He believes that business success should create positive impact not just for shareholders, but for employees, communities, and the environment we serve.": 'De filosofie van Chaudhary draait om integriteit, duurzaamheid en oprechte zorg voor de klant. Hij gelooft dat zakelijk succes niet alleen positief moet zijn voor aandeelhouders, maar ook voor medewerkers, gemeenschappen en het milieu dat wij dienen.',
  '"Every service we provide, every product we sell, carries our name and reputation. That\'s why we never compromise on quality. Our clients don\'t just hire a service - they partner with a team that genuinely cares about their success and their future."': '"Elke dienst die wij leveren en elk product dat wij verkopen draagt onze naam en reputatie. Daarom sluiten wij nooit compromissen op kwaliteit. Onze klanten kopen niet zomaar een dienst - zij werken samen met een team dat echt geeft om hun succes en hun toekomst."',
  'Our Mission': 'Onze missie',
  'To deliver exceptional services and products that enhance the quality of life for our clients, while creating meaningful employment opportunities and contributing positively to our community and environment.': 'Uitzonderlijke diensten en producten leveren die de levenskwaliteit van onze klanten verbeteren, terwijl wij betekenisvolle werkgelegenheid creeren en positief bijdragen aan onze gemeenschap en omgeving.',
  'Our Vision': 'Onze visie',
  'To become the Netherlands\' most trusted and sustainable multi-service group, recognized for quality, innovation, and our positive impact on people\'s lives - from the spaces they inhabit to the food they enjoy.': 'Uitgroeien tot de meest vertrouwde en duurzame multi-servicegroep van Nederland, erkend om kwaliteit, innovatie en onze positieve impact op het leven van mensen - van de ruimtes waarin zij wonen tot het eten waarvan zij genieten.',
  'Core Values': 'Kernwaarden',
  'What Guides Us Every Day': 'Wat ons elke dag leidt',
  'Integrity': 'Integriteit',
  'We do what we say and say what we do. Honesty and transparency guide every interaction with our clients and partners.': 'Wij doen wat wij zeggen en zeggen wat wij doen. Eerlijkheid en transparantie sturen elke interactie met klanten en partners.',
  'Excellence': 'Excellentie',
  'Good enough isn\'t good enough. We strive for exceptional quality in every service we deliver and every product we create.': 'Goed genoeg is niet goed genoeg. Wij streven naar uitzonderlijke kwaliteit in elke dienst die wij leveren en elk product dat wij maken.',
  'Sustainability': 'Duurzaamheid',
  'Environmental responsibility isn\'t optional. Every company in our group operates with eco-friendly practices at its core.': 'Verantwoordelijkheid voor het milieu is geen keuze. Elk bedrijf in onze groep werkt vanuit milieuvriendelijke principes.',
  'Community': 'Gemeenschap',
  'We invest in our team, support local initiatives, and believe business success should benefit everyone around us.': 'Wij investeren in ons team, ondersteunen lokale initiatieven en geloven dat zakelijk succes iedereen om ons heen ten goede moet komen.',
  'Innovation': 'Innovatie',
  'We embrace new technologies and methods to continuously improve our services and stay ahead of industry standards.': 'Wij omarmen nieuwe technologieen en methoden om onze diensten voortdurend te verbeteren en voorop te blijven lopen in de sector.',
  'Client Focus': 'Klantgerichtheid',
  'Our clients\' needs drive everything we do. We listen, adapt, and deliver solutions that exceed expectations.': 'De behoeften van onze klanten sturen alles wat wij doen. Wij luisteren, passen ons aan en leveren oplossingen die verwachtingen overtreffen.',
  'Ready to Join the Roots Family?': 'Klaar om deel uit te maken van de Roots-familie?',
  'Whether as a client, partner, or team member - we\'d love to have you with us.': 'Of u nu klant, partner of teamlid bent - wij verwelkomen u graag bij ons.'
};

const SERVICES_NL_TEXT_TRANSLATIONS = {
  'What We Do': 'Wat we doen',
  'Our Services': 'Onze diensten',
  'A complete portfolio of services spanning staffing, cleaning, facility management, food trading, and natural foods.': 'Een volledig portfolio van diensten op het gebied van personeelsdiensten, schoonmaak, facilitair beheer, foodhandel en natuurlijke voeding.',
  'Explore by Company': 'Ontdek per bedrijf',
  'Browse our services organized by company. Each of our five businesses offers specialized expertise in their domain.': 'Bekijk onze diensten per bedrijf. Elk van onze vijf ondernemingen biedt gespecialiseerde expertise binnen zijn eigen domein.',
  'Arbexo - Professional Staffing Solutions': 'Arbexo - Professionele personeelsoplossingen',
  '57+ skilled professionals serving construction, logistics, and facility management across the Netherlands.': '57+ vakbekwame professionals actief in bouw, logistiek en facilitair beheer in heel Nederland.',
  'Construction Workers': 'Bouwmedewerkers',
  'Scaffolders, painters, general laborers for construction sites.': 'Steigerbouwers, schilders en allround bouwmedewerkers voor bouwplaatsen.',
  'Logistics Staff': 'Logistiek personeel',
  'Warehouse operators, forklift drivers, distribution support.': 'Magazijnmedewerkers, heftruckchauffeurs en distributieondersteuning.',
  'Facility Services': 'Facilitaire diensten',
  'Building maintenance, site support, technical staff.': 'Gebouwonderhoud, locatieondersteuning en technisch personeel.',
  'Flexible Staffing': 'Flexibele inzet',
  'Temporary and permanent placement options.': 'Opties voor tijdelijke en vaste plaatsing.',
  'HR Solutions': 'HR-oplossingen',
  'Full payroll, compliance, and workforce management.': 'Volledige salarisadministratie, compliance en workforce management.',
  'Recruitment': 'Werving',
  'Finding the right talent for specialized roles.': 'Het vinden van het juiste talent voor specialistische functies.',
  'Roots Clean Up B.V. - Premium Residential Cleaning': 'Roots Clean Up B.V. - Premium schoonmaak voor woningen',
  '83+ homes maintained with 98% retention rate. Professional cleaning services in Amsterdam.': '83+ woningen onderhouden met een retentie van 98%. Professionele schoonmaakdiensten in Amsterdam.',
  'Regular Cleaning': 'Regelmatige schoonmaak',
  'Weekly, bi-weekly, or monthly home cleaning.': 'Wekelijkse, tweewekelijkse of maandelijkse schoonmaak van woningen.',
  'Deep Cleaning': 'Dieptereiniging',
  'Thorough top-to-bottom cleaning for a fresh start.': 'Grondige schoonmaak van boven tot beneden voor een frisse start.',
  'Move In/Out': 'Verhuis in/uit',
  'Specialized cleaning for property transitions.': 'Gespecialiseerde schoonmaak bij verhuizingen en opleveringen.',
  'Window Cleaning': 'Ramen wassen',
  'Crystal-clear windows inside and out.': 'Glasheldere ramen van binnen en buiten.',
  'Upholstery Care': 'Meubel- en tapijtzorg',
  'Carpet and furniture cleaning services.': 'Schoonmaak van tapijt en meubilair.',
  'Office Cleaning': 'Kantoorschoonmaak',
  'Professional workspace cleaning solutions.': 'Professionele schoonmaakoplossingen voor werkplekken.',
  'Roots Services B.V. - Facility Management': 'Roots Services B.V. - Facilitair beheer',
  '1.1M+ service hours completed. HVAC, electrical, solar, and full building management.': '1,1M+ service-uren voltooid. HVAC, elektra, zonne-energie en volledig gebouwbeheer.',
  'HVAC & Climate': 'HVAC & klimaat',
  'AC, VRF systems, heating, and climate control.': 'Airconditioning, VRF-systemen, verwarming en klimaatbeheersing.',
  'Electrical': 'Elektrisch',
  'Installations, maintenance, and repairs.': 'Installaties, onderhoud en reparaties.',
  'Solar Energy': 'Zonne-energie',
  'PV panels, EV charging, energy solutions.': 'PV-panelen, EV-laden en energieoplossingen.',
  'Plumbing': 'Loodgieterswerk',
  'Certified plumbing installations and repairs.': 'Gecertificeerde loodgietersinstallaties en reparaties.',
  'Carpentry': 'Timmerwerk',
  'Custom woodwork and renovations.': 'Maatwerk in hout en renovaties.',
  'Warehouse and post-construction cleanup.': 'Magazijnschoonmaak en opleveringsschoonmaak na bouw.',
  'Uni Foods - Premium Ethnic Groceries': 'Uni Foods - Premium internationale boodschappen',
  'Authentic ingredients from Pakistan, Korea, China, and Japan delivered across the Netherlands.': 'Authentieke ingredienten uit Pakistan, Korea, China en Japan geleverd in heel Nederland.',
  'Spices, rice, lentils, pickles from Pakistan & India.': 'Kruiden, rijst, linzen en pickles uit Pakistan en India.',
  'Korean': 'Koreaans',
  'Ramen, kimchi, gochujang, K-food favorites.': 'Ramen, kimchi, gochujang en andere K-food favorieten.',
  'Chinese': 'Chinees',
  'Noodles, sauces, teas, and specialties.': 'Noedels, sauzen, thee en specialiteiten.',
  'Japanese': 'Japans',
  'Miso, sushi rice, nori, matcha, and more.': 'Miso, sushirijst, nori, matcha en meer.',
  'Temperature-controlled meats and vegetables.': 'Temperatuurgecontroleerd vlees en groente.',
  'Free Delivery': 'Gratis levering',
  'Free shipping on qualifying orders.': 'Gratis verzending bij bestellingen die in aanmerking komen.',
  "Mom's Natural Foods - Wholesome Goodness": "Mom's Natural Foods - Pure goedheid",
  'Homemade granola, muesli, and energy bars made with 100% natural ingredients.': 'Huisgemaakte granola, muesli en energierepen gemaakt met 100% natuurlijke ingredienten.',
  'Granola Varieties': 'Granolavarianten',
  'Classic Honey, Berry, Chocolate, Tropical, Nutty.': 'Klassieke honing, bessen, chocolade, tropisch en noten.',
  'Energy Bars': 'Energierepen',
  'Natural energy snacks for active lifestyles.': 'Natuurlijke energiesnacks voor een actieve levensstijl.',
  'Breakfast Bundles': 'Ontbijtbundels',
  'Curated collections for variety lovers.': 'Samengestelde pakketten voor liefhebbers van variatie.',
  '100% Natural': '100% natuurlijk',
  'No preservatives, no artificial ingredients.': 'Geen conserveermiddelen, geen kunstmatige ingredienten.',
  'Small Batch': 'Kleine batches',
  'Handcrafted in small batches for freshness.': 'Met de hand gemaakt in kleine batches voor optimale versheid.',
  'Gift Options': 'Cadeau-opties',
  'Perfect healthy gifts for loved ones.': 'Perfecte gezonde cadeaus voor dierbaren.',
  'Quality First': 'Kwaliteit eerst',
  'Uncompromising standards across all services': 'Compromisloze standaarden in alle diensten',
  'Reliable': 'Betrouwbaar',
  'Consistent delivery, on time, every time': 'Constante levering, altijd op tijd',
  'Experienced': 'Ervaren',
  'Skilled teams with proven track records': 'Vakkundige teams met bewezen resultaten',
  'Responsive': 'Snel reagerend',
  'Always available when you need us': 'Altijd beschikbaar wanneer u ons nodig heeft',
  'Ready to Get Started?': 'Klaar om te beginnen?',
  'Contact us today to discuss your needs and discover how we can help.': 'Neem vandaag contact op om uw behoeften te bespreken en te ontdekken hoe wij kunnen helpen.'
};

const CAREERS_NL_TEXT_TRANSLATIONS = {
  'Careers at Roots Group': 'Vacatures bij Roots Group',
  'Build your future with a diverse team across five thriving companies. We\'re always looking for talented, dedicated individuals.': 'Bouw aan uw toekomst met een divers team in vijf groeiende bedrijven. Wij zijn altijd op zoek naar getalenteerde en toegewijde mensen.',
  'Why Work With Us': 'Waarom bij ons werken',
  'Join a growing team across cleaning, facility management, and food businesses with opportunities to learn and advance.': 'Word deel van een groeiend team in schoonmaak, facilitair beheer en foodbedrijven, met kansen om te leren en door te groeien.',
  'Growth Opportunities': 'Groeikansen',
  'Clear paths for advancement across all companies': 'Duidelijke doorgroeipaden binnen alle bedrijven',
  'Diverse Teams': 'Diverse teams',
  'Work with people from all backgrounds': 'Werk met mensen uit allerlei achtergronden',
  'Fair Compensation': 'Eerlijke beloning',
  'Competitive wages and benefits': 'Concurrerende lonen en voordelen',
  'Supportive Culture': 'Ondersteunende cultuur',
  'Team-first mentality and mutual respect': 'Een teamgerichte mentaliteit en wederzijds respect',
  'What We Offer': 'Wat wij bieden',
  'Competitive salaries based on experience': 'Concurrerende salarissen op basis van ervaring',
  'Flexible working arrangements': 'Flexibele werkafspraken',
  'Professional development and training': 'Professionele ontwikkeling en training',
  'Health and wellness support': 'Ondersteuning voor gezondheid en welzijn',
  'Team events and celebrations': 'Teamevenementen en vieringen',
  'Modern equipment and tools': 'Moderne apparatuur en hulpmiddelen',
  'Clear performance goals and feedback': 'Duidelijke prestatiedoelen en feedback',
  'Opportunity to work across companies': 'Kans om over meerdere bedrijven heen te werken',
  'Open Positions': 'Openstaande functies',
  'Current Opportunities': 'Huidige kansen',
  'Location:': 'Locatie:',
  'Type:': 'Type:',
  'Description:': 'Beschrijving:',
  'Requirements:': 'Vereisten:',
  'Construction Workers': 'Bouwmedewerkers',
  'Amsterdam & surrounding areas': 'Amsterdam en omgeving',
  'Full-time / Flexible': 'Fulltime / flexibel',
  'Join our construction staffing team. We\'re looking for scaffolders, painters, general laborers, and site support personnel.': 'Word onderdeel van ons bouwteam voor personeelsdiensten. Wij zoeken steigerbouwers, schilders, allround medewerkers en locatieondersteuning.',
  'Experience in construction preferred': 'Ervaring in de bouw heeft de voorkeur',
  'Physical fitness and reliability': 'Fysieke fitheid en betrouwbaarheid',
  'Valid work permit for Netherlands': 'Geldige werkvergunning voor Nederland',
  'Team player attitude': 'Teamgerichte instelling',
  'Warehouse & Logistics Staff': 'Magazijn- en logistiek personeel',
  'Amsterdam, Rotterdam, Utrecht': 'Amsterdam, Rotterdam, Utrecht',
  'Full-time / Part-time': 'Fulltime / parttime',
  'Support our logistics partners with warehouse operations, forklift driving, and distribution tasks.': 'Ondersteun onze logistieke partners bij magazijnwerk, heftruckwerk en distributietaken.',
  'Forklift certification (for driver roles)': 'Heftruckcertificaat (voor bestuurdersfuncties)',
  'Able to work flexible shifts': 'Beschikbaar voor flexibele diensten',
  'Attention to detail': 'Oog voor detail',
  'Cleaning Professionals': 'Schoonmaakprofessionals',
  'Join our premium residential cleaning team. Provide top-quality cleaning services to homes across Amsterdam.': 'Word onderdeel van ons premium schoonmaakteam voor woningen. Lever hoogwaardige schoonmaakdiensten aan huizen in heel Amsterdam.',
  'Prior cleaning experience preferred': 'Eerdere schoonmaakervaring heeft de voorkeur',
  'Attention to detail and high standards': 'Oog voor detail en hoge standaarden',
  'Reliable transportation': 'Betrouwbaar vervoer',
  'Friendly, professional demeanor': 'Vriendelijke en professionele uitstraling',
  'HVAC Technicians': 'HVAC-technici',
  'Amsterdam & Netherlands-wide': 'Amsterdam en heel Nederland',
  'Full-time': 'Fulltime',
  'Install, maintain, and repair HVAC systems including AC, VRF/VRV, and heating systems.': 'Installeer, onderhoud en repareer HVAC-systemen, inclusief airconditioning, VRF/VRV en verwarmingssystemen.',
  'HVAC certification required': 'HVAC-certificering vereist',
  '3+ years experience preferred': '3+ jaar ervaring heeft de voorkeur',
  'Valid driver\'s license': 'Geldig rijbewijs',
  'Problem-solving skills': 'Probleemoplossend vermogen',
  'Electricians & Solar Installers': 'Elektriciens en zonnepaneelinstallateurs',
  'Work on electrical installations, solar panel systems, and EV charging infrastructure.': 'Werk aan elektrische installaties, zonnepanelensystemen en laadinfrastructuur voor elektrische voertuigen.',
  'Electrical certification required': 'Elektrische certificering vereist',
  'Solar installation experience a plus': 'Ervaring met zonne-installaties is een plus',
  'Safety-conscious mindset': 'Een veiligheidsbewuste instelling',
  'Delivery Drivers': 'Bezorgchauffeurs',
  'Uni Foods / Mom\'s Natural Foods': 'Uni Foods / Mom\'s Natural Foods',
  'Deliver food products to customers across the Netherlands. Temperature-controlled delivery experience a plus.': 'Bezorg voedingsproducten aan klanten in heel Nederland. Ervaring met temperatuurgecontroleerde bezorging is een plus.',
  'Valid driver\'s license (B category minimum)': 'Geldig rijbewijs (minimaal categorie B)',
  'Clean driving record': 'Schone rijhistorie',
  'Customer service skills': 'Vaardigheden in klantenservice',
  'Punctual and reliable': 'Stipt en betrouwbaar',
  'How to Apply': 'Hoe solliciteren',
  'Simple Application Process': 'Eenvoudig sollicitatieproces',
  'Submit Application': 'Sollicitatie indienen',
  'Fill out our contact form with your details, CV, and the position you\'re interested in.': 'Vul ons contactformulier in met uw gegevens, CV en de functie waarin u geinteresseerd bent.',
  'Interview': 'Gesprek',
  'We\'ll reach out to schedule a conversation - either in person or via video call.': 'Wij nemen contact op om een gesprek in te plannen - persoonlijk of via video.',
  'Welcome Aboard': 'Welkom aan boord',
  'Once selected, we\'ll complete paperwork and get you started with your team!': 'Zodra u bent geselecteerd, ronden wij de administratie af en kunt u met uw team starten!',
  'Our Team': 'Ons team',
  'I started as a cleaner and now I\'m a team supervisor. Roots Group really invests in its people. The growth opportunities are real!': 'Ik begon als schoonmaker en ben nu teamleider. Roots Group investeert echt in mensen. De groeikansen zijn er echt!',
  'Team Supervisor, Roots Clean Up B.V.': 'Teamleider, Roots Clean Up B.V.',
  'The flexibility here is great. I can manage my schedule around my family commitments. They truly understand work-life balance.': 'De flexibiliteit hier is geweldig. Ik kan mijn rooster afstemmen op mijn gezin. Ze begrijpen werk-privébalans echt.',
  'HVAC Technician, Roots Services B.V.': 'HVAC-technicus, Roots Services B.V.',
  'Coming from another country, I was worried about finding good work. Arbexo helped me get placed in a great warehouse job with fair pay.': 'Omdat ik uit een ander land kwam, was ik bang dat ik geen goed werk zou vinden. Arbexo hielp mij aan een uitstekende magazijnfunctie met eerlijk loon.',
  'Warehouse Operator, via Arbexo': 'Magazijnmedewerker, via Arbexo',
  'The team spirit here is amazing. Everyone helps each other, and management actually listens to our feedback.': 'De teamspirit hier is geweldig. Iedereen helpt elkaar en het management luistert echt naar onze feedback.',
  'Cleaning Professional, Roots Clean Up B.V.': 'Schoonmaakprofessional, Roots Clean Up B.V.',
  'Ready to Join Our Team?': 'Klaar om ons team te versterken?',
  'Take the first step towards a rewarding career with Roots Group.': 'Zet de eerste stap naar een waardevolle carriere bij Roots Group.',
  'Opportunities available at:': 'Kansen beschikbaar bij:'
};

const CONTACT_NL_TEXT_TRANSLATIONS = {
  'Contact Roots Group of Companies in Amsterdam. Get in touch for staffing, cleaning, facility management, or food products inquiries.': 'Neem contact op met Roots Group of Companies in Amsterdam. Benader ons voor personeelsdiensten, schoonmaak, facilitair beheer of vragen over foodproducten.',
  "Reach out to Roots Group of Companies. We'd love to hear from you.": 'Neem contact op met Roots Group of Companies. Wij horen graag van u.',
  'Get In Touch': 'Neem contact op',
  'Contact Us': 'Contact opnemen',
  'Have a question or ready to get started? We\'d love to hear from you.': 'Heeft u een vraag of wilt u direct starten? Wij horen graag van u.',
  'Send a Message': 'Stuur een bericht',
  'Fill out the form below and we\'ll get back to you within 24 hours.': 'Vul het onderstaande formulier in en wij nemen binnen 24 uur contact met u op.',
  'Full Name *': 'Volledige naam *',
  'Email Address *': 'E-mailadres *',
  'Phone Number': 'Telefoonnummer',
  'Company (Optional)': 'Bedrijf (optioneel)',
  'Subject *': 'Onderwerp *',
  'Staffing Services (Arbexo B.V.)': 'Personeelsdiensten (Arbexo B.V.)',
  'Cleaning Services (Roots Clean Up B.V.)': 'Schoonmaakdiensten (Roots Clean Up B.V.)',
  'Facility Management (Roots Services B.V.)': 'Facilitair beheer (Roots Services B.V.)',
  'Food Trading (Uni Foods)': 'Foodhandel (Uni Foods)',
  'Natural Foods (Mom\'s Natural)': 'Natuurlijke voeding (Mom\'s Natural)',
  'Other': 'Overig',
  'Message *': 'Bericht *',
  'I agree to the privacy policy and consent to being contacted.': 'Ik ga akkoord met het privacybeleid en geef toestemming om gecontacteerd te worden.',
  'Thank you! Your message has been sent. We\'ll get back to you soon.': 'Dank u wel! Uw bericht is verzonden. Wij nemen snel contact met u op.',
  'Reach Out Directly': 'Neem direct contact op',
  'Prefer to reach out directly? Here\'s how you can contact us.': 'Liever direct contact? Zo kunt u ons bereiken.',
  'Office Address': 'Kantooradres',
  'Business Hours': 'Openingstijden',
  'Roots Group HQ': 'Hoofdkantoor Roots Group',
  'Find Us': 'Vind ons',
  'Frequently Asked Questions': 'Veelgestelde vragen',
  'What services does Roots Group offer?': 'Welke diensten biedt Roots Group aan?',
  'Roots Group operates five companies: Arbexo (professional staffing), Roots Clean Up B.V. (residential cleaning), Roots Services B.V. (facility management, HVAC, electrical, solar), Uni Foods (ethnic groceries), and Mom\'s Natural Foods (healthy granola and snacks).': 'Roots Group bestaat uit vijf bedrijven: Arbexo (professionele personeelsdiensten), Roots Clean Up B.V. (schoonmaak voor woningen), Roots Services B.V. (facilitair beheer, HVAC, elektra, zonne-energie), Uni Foods (internationale boodschappen) en Mom\'s Natural Foods (gezonde granola en snacks).',
  'Where are you located?': 'Waar zijn jullie gevestigd?',
  'Our headquarters is located at Keienbergweg 38 A, 1101 GE Amsterdam, Netherlands. We serve clients throughout Amsterdam and across the Netherlands.': 'Ons hoofdkantoor is gevestigd aan Keienbergweg 38 A, 1101 GE Amsterdam, Nederland. Wij bedienen klanten in heel Amsterdam en in de rest van Nederland.',
  'How can I request a quote?': 'Hoe kan ik een offerte aanvragen?',
  'You can request a quote by filling out the contact form on this page, emailing us directly, or calling our office. Select the relevant service in the subject dropdown and provide details about your needs.': 'U kunt een offerte aanvragen door het contactformulier op deze pagina in te vullen, ons direct te mailen of ons kantoor te bellen. Kies de relevante dienst in het onderwerpmenu en geef details over uw wensen.',
  'Are you hiring?': 'Zijn jullie aan het werven?',
  'Yes! We\'re always looking for talented individuals. Visit our': 'Ja! Wij zijn altijd op zoek naar getalenteerde mensen. Bezoek onze',
  'Careers page': 'vacaturepagina',
  'to see current openings, or submit a general application through this contact form by selecting "Career Opportunities" as the subject.': 'om actuele vacatures te bekijken, of stuur een open sollicitatie via dit contactformulier door "Carrierekansen" als onderwerp te kiezen.',
  'What are your response times?': 'Wat zijn jullie responstijden?',
  'We aim to respond to all inquiries within 24 business hours. For urgent matters, we recommend calling us directly during business hours (Monday-Friday, 9:00-18:00).': 'Wij streven ernaar om alle aanvragen binnen 24 werkuren te beantwoorden. Voor spoedeisende zaken raden wij aan ons direct te bellen tijdens openingstijden (maandag-vrijdag, 9:00-18:00).',
  'Ethnic Groceries': 'Internationale boodschappen',
  'Healthy Snacks': 'Gezonde snacks',
  'Keienbergweg 38 A, Amsterdam': 'Keienbergweg 38 A, Amsterdam',
  'Netherlands': 'Nederland'
};

const ARBEXO_NL_TEXT_TRANSLATIONS = {
  'Arbexo - Professional Cleaning Services Amsterdam | Roots Group': 'Arbexo - Professionele schoonmaakdiensten Amsterdam | Roots Group',
  'Your Reliable Cleaning Partner': 'Uw betrouwbare schoonmaakpartner',
  'Professional cleaning services for residential, commercial, industrial, and specialized environments. 57+ dedicated professionals delivering spotless results across Amsterdam.': 'Professionele schoonmaakdiensten voor woningen, bedrijven, industrie en specialistische omgevingen. 57+ toegewijde professionals leveren vlekkeloze resultaten in heel Amsterdam.',
  'About Arbexo': 'Over Arbexo',
  'Arbexo is your trusted partner for professional cleaning services across Amsterdam. Founded by Ch. Mursaleen, our team of 57+ dedicated professionals is committed to delivering exceptional results in every environment we serve.': 'Arbexo is uw vertrouwde partner voor professionele schoonmaakdiensten in heel Amsterdam. Ons team van 57+ toegewijde professionals, opgericht door Ch. Mursaleen, zet zich in voor uitzonderlijke resultaten in elke omgeving die wij bedienen.',
  'From cozy residential spaces to sprawling industrial facilities, we bring the same attention to detail and commitment to quality. All our cleaning products are eco-certified, and every service comes with our 100% satisfaction guarantee.': 'Van knusse woonruimtes tot grote industriele locaties: wij brengen overal dezelfde aandacht voor detail en toewijding aan kwaliteit. Al onze schoonmaakproducten zijn eco-gecertificeerd en elke dienst wordt geleverd met 100% tevredenheidsgarantie.',
  'What Sets Us Apart': 'Wat ons onderscheidt',
  '57+ Trained Professionals': '57+ getrainde professionals',
  'Our team is fully trained, vetted, and equipped to handle any cleaning challenge.': 'Ons team is volledig getraind, zorgvuldig geselecteerd en uitgerust om elke schoonmaakuitdaging aan te kunnen.',
  'Eco-Certified Products': 'Eco-gecertificeerde producten',
  'All our cleaning products are environmentally certified and safe for your family, pets, and the planet.': 'Al onze schoonmaakproducten zijn milieugecertificeerd en veilig voor uw gezin, huisdieren en de planeet.',
  'Flexible Scheduling': 'Flexibele planning',
  'Monday to Friday, 9:00-17:00 - we work around your schedule.': 'Maandag tot vrijdag, 9:00-17:00 - wij werken rond uw planning.',
  'Satisfaction': 'Tevredenheid',
  'Not happy with our service? We\'ll come back and make it right - no questions asked.': 'Niet tevreden met onze service? Dan komen wij terug om het in orde te maken - zonder discussie.',
  'Complete Cleaning Solutions': 'Volledige schoonmaakoplossingen',
  'Whatever your cleaning needs, Arbexo has the expertise and equipment to deliver spotless results.': 'Wat uw schoonmaakbehoefte ook is, Arbexo heeft de expertise en uitrusting om vlekkeloze resultaten te leveren.',
  'Service Types': 'Soorten diensten',
  'Complete home cleaning services tailored to your schedule and preferences.': 'Volledige schoonmaak van woningen, afgestemd op uw planning en voorkeuren.',
  'Hospital Cleaning': 'Ziekenhuisschoonmaak',
  'Healthcare facilities with strict sanitization protocols.': 'Zorglocaties met strenge hygiënische protocollen.',
  'Warehouse Cleaning': 'Magazijnschoonmaak',
  'Large storage facilities and distribution centers.': 'Grote opslaglocaties en distributiecentra.',
  'Stadium Cleaning': 'Stadionschoonmaak',
  'Sports venues and event spaces cleaned to perfection.': 'Sportlocaties en evenementruimtes perfect gereinigd.',
  'Post-Construction': 'Na de bouw',
  'Construction site cleanup and final polish.': 'Schoonmaak van bouwplaatsen en laatste opleveringsafwerking.',
  'Window Cleaning': 'Ramen wassen',
  'Crystal-clear windows for residential and commercial buildings.': 'Kristalheldere ramen voor woningen en bedrijfsgebouwen.',
  'Carpet & Floor': 'Tapijt & vloeren',
  'Deep carpet cleaning and floor maintenance.': 'Diepe reiniging van tapijten en onderhoud van vloeren.',
  'Kitchen Deep-Clean': 'Grondige keukenreiniging',
  'Thorough kitchen sanitization for homes and commercial kitchens.': 'Grondige ontsmetting van keukens in woningen en professionele keukens.',
  'Park Maintenance': 'Onderhoud van parken',
  'Outdoor space cleaning and maintenance services.': 'Schoonmaak en onderhoud van buitenruimtes.',
  'Transport Cleaning': 'Schoonmaak van transport',
  'Vehicles, stations, and transport infrastructure.': 'Voertuigen, stations en transportinfrastructuur.',
  'Educational Institutions': 'Onderwijsinstellingen',
  'Schools, universities, and training centers kept clean and healthy.': 'Scholen, universiteiten en opleidingscentra schoon en gezond gehouden.',
  'Fast-Food Chains': 'Fastfoodketens',
  'Restaurant and food service establishment cleaning.': 'Schoonmaak voor restaurants en horecalocaties.',
  'Ready for a Spotless Space?': 'Klaar voor een vlekkeloze ruimte?',
  'Testimonials': 'Testimonials',
  'Arbexo has been cleaning our hospital wards for over a year now. Their attention to hygiene protocols and consistent quality have made them an invaluable partner in patient care.': 'Arbexo reinigt onze ziekenhuisafdelingen al meer dan een jaar. Hun aandacht voor hygieneprotocollen en constante kwaliteit maakt hen tot een onmisbare partner in de zorg.',
  'Hospital Administrator, Amsterdam': 'Ziekenhuisbeheerder, Amsterdam',
  'We hired Arbexo for post-construction cleanup of our new office building. They transformed a dusty construction site into a move-in ready space in record time.': 'Wij huurden Arbexo in voor de opleveringsschoonmaak van ons nieuwe kantoorgebouw. Zij veranderden een stoffige bouwplaats in recordtijd in een ruimte die direct klaar was voor gebruik.',
  'Project Manager, Construction Firm': 'Projectmanager, bouwbedrijf',
  'As a working mom, I don\'t have time to keep up with deep cleaning. Arbexo\'s residential service has been a lifesaver - my home has never looked better!': 'Als werkende moeder heb ik geen tijd voor grondige schoonmaak. De woningservice van Arbexo is een redding geweest - mijn huis heeft er nog nooit zo goed uitgezien!',
  'Homeowner, Amsterdam Zuid': 'Huiseigenaar, Amsterdam Zuid'
};

const BUSINESSES_NL_TEXT_TRANSLATIONS = {
  '"Your Reliable Cleaning Partner"': '"Uw betrouwbare schoonmaakpartner"',
  '"A Spotless Reputation Every Time"': '"Altijd een vlekkeloze reputatie"',
  '"Certified Installation & Flawless Cleaning"': '"Gecertificeerde installatie & vlekkeloze uitvoering"',
  '"Authentic Global Flavors Delivered to Your Door"': '"Authentieke wereldsmaken bij u thuis bezorgd"',
  '"Wholesome Natural Foods For A Healthy Life"': '"Pure natuurlijke voeding voor een gezond leven"',
  'One Group, Multiple Strengths': 'Een groep, meerdere krachten',
  'From professional cleaning and facility management to international cuisine and organic health foods - each company in our portfolio operates with the same dedication to excellence that customers have come to expect from the Roots name.': 'Van professionele schoonmaak en facilitair beheer tot internationale keukens en biologische gezondheidsvoeding - elk bedrijf in ons portfolio werkt met dezelfde toewijding aan kwaliteit die klanten van de naam Roots verwachten.',
  'Five diverse companies united by a commitment to quality, sustainability, and exceptional service across the Netherlands.': 'Vijf uiteenlopende bedrijven, verbonden door kwaliteit, duurzaamheid en uitzonderlijke service in heel Nederland.',
  'Interested in Partnering With Us?': 'Geinteresseerd in samenwerking met ons?',
  'Whether you need our services or want to explore business opportunities - let\'s talk.': 'Of u nu onze diensten nodig heeft of zakelijke kansen wilt verkennen - laten we praten.',
  'Farm Fresh': 'Vers van de boerderij',
  '30-day happiness guarantee': '30 dagen tevredenheidsgarantie',
  'Free Ship EUR35+': 'Gratis verzending vanaf EUR35',
  'Free local delivery on orders EUR50+': 'Gratis lokale levering vanaf EUR50',
  'No Preservatives': 'Geen conserveermiddelen',
  'Handyman': 'Klusservice',
  'Hospital': 'Ziekenhuis',
  'Move-in/out': 'Verhuisschoonmaak',
  'Solar/EV': 'Zonne-energie/EV',
  '1.1M+ Hours': '1,1M+ uur',
  '98% Retention': '98% retentie',
  '100% Organic': '100% biologisch',
  'Professional cleaning services for every environment. From residential homes to hospitals, stadiums to warehouses - Arbexo delivers spotless results with 57+ dedicated professionals and 100% eco-certified products.': 'Professionele schoonmaakdiensten voor elke omgeving. Van woningen tot ziekenhuizen, van stadions tot magazijnen - Arbexo levert vlekkeloze resultaten met 57+ toegewijde professionals en 100% eco-gecertificeerde producten.',
  'Founded in 2019, Roots Clean Up has maintained an exceptional 98% client retention rate. We specialize in residential, commercial, deep cleaning, and eco-friendly green cleaning solutions with customized plans for every need.': 'Sinds 2019 heeft Roots Clean Up een uitzonderlijk klantbehoud van 98% gerealiseerd. Wij zijn gespecialiseerd in schoonmaak voor woningen en bedrijven, dieptereiniging en milieuvriendelijke oplossingen met maatwerkplannen voor elke behoefte.',
  'Complete building and facility management solutions. From HVAC systems and electrical work to solar installations and industrial cleaning - we\'ve completed 1.1M+ service hours across 30+ major projects with a team of 15+ specialists.': 'Complete oplossingen voor gebouw- en facilitair beheer. Van HVAC-systemen en elektra tot zonne-installaties en industriele schoonmaak - wij hebben 1,1M+ service-uren voltooid in 30+ grote projecten met een team van 15+ specialisten.',
  'International grocery e-commerce bringing the world\'s flavors to the Netherlands. From subcontinental spices to Korean favorites, Chinese & Japanese cuisine to fresh & frozen specialties - enjoy free shipping on orders over EUR35.': 'Internationale online supermarkt die wereldse smaken naar Nederland brengt. Van subcontinentale kruiden tot Koreaanse favorieten, van Chinese en Japanse keuken tot verse en diepvries specialiteiten - profiteer van gratis verzending vanaf EUR35.',
  'Artisan natural food brand creating 100% organic, gluten-free granolas and healthy snacks. No preservatives, no refined sugars, no artificial additives - just pure, farm-fresh goodness with free local delivery on orders over EUR50.': 'Ambachtelijk merk voor natuurlijke voeding dat 100% biologische, glutenvrije granola en gezonde snacks maakt. Geen conserveermiddelen, geen geraffineerde suikers, geen kunstmatige toevoegingen - alleen pure, verse kwaliteit met gratis lokale levering vanaf EUR50.'
};

const MOMS_NL_TEXT_TRANSLATIONS = {
  'Wholesome Goodness Made with Love': 'Pure goedheid, met liefde gemaakt',
  'Homemade granola, muesli, and healthy snacks crafted from premium natural ingredients. No preservatives, just pure goodness.': 'Huisgemaakte granola, muesli en gezonde snacks gemaakt van premium natuurlijke ingredienten. Geen conserveermiddelen, alleen pure kwaliteit.',
  'Our Story': 'Ons verhaal',
  'Mom\'s Natural Foods was born from a simple belief: healthy food should taste amazing. We started in a small kitchen, creating granola recipes that our families loved - recipes passed down and perfected over generations.': 'Mom\'s Natural Foods is ontstaan uit een eenvoudige overtuiging: gezond eten moet geweldig smaken. We begonnen in een kleine keuken, waar we granolarecepten maakten waar onze families van hielden - recepten die van generatie op generatie zijn doorgegeven en verfijnd.',
  'Today, we continue that tradition, crafting each batch with the same love and attention to detail. Our granola and snacks are made with premium nuts, seeds, honey, and dried fruits - no shortcuts, no preservatives, just wholesome goodness.': 'Vandaag zetten wij die traditie voort en maken wij elke batch met dezelfde liefde en aandacht voor detail. Onze granola en snacks worden gemaakt met premium noten, zaden, honing en gedroogd fruit - zonder snelkoppelingen, zonder conserveermiddelen, alleen pure kwaliteit.',
  'Wholesome Granola Collection': 'Pure granolacollectie',
  'Classic Honey Granola': 'Klassieke honinggranola',
  'Oats, almonds, honey, coconut': 'Haver, amandelen, honing, kokos',
  'Berry Blast Muesli': 'Bessenmuesli',
  'Mixed berries, oats, seeds': 'Gemengde bessen, haver, zaden',
  'Chocolate Crunch': 'Chocolade crunch',
  'Dark chocolate, hazelnuts, oats': 'Pure chocolade, hazelnoten, haver',
  'Tropical Paradise': 'Tropisch paradijs',
  'Mango, pineapple, coconut, macadamia': 'Mango, ananas, kokos, macadamia',
  'Nutty Delight': 'Notenmix deluxe',
  'Almonds, cashews, walnuts, pecans': 'Amandelen, cashewnoten, walnoten, pecannoten',
  'Apple Cinnamon': 'Appel kaneel',
  'Dried apple, cinnamon, oats, raisins': 'Gedroogde appel, kaneel, haver, rozijnen',
  'Energy Bars Pack': 'Pakket energierepen',
  'Dates, nuts, seeds, honey (6 bars)': 'Dadels, noten, zaden, honing (6 repen)',
  'Breakfast Bundle': 'Ontbijtbundel',
  '3 granola varieties (Classic, Berry, Nutty)': '3 granolasoorten (klassiek, bessen, noten)',
  'What Makes Us Special': 'Wat ons bijzonder maakt',
  'Made Like Mom Used to Make': 'Gemaakt zoals vroeger thuis',
  'Crafted in small batches with care': 'Met zorg gemaakt in kleine batches',
  'Premium Ingredients': 'Premium ingredienten',
  'Only the finest natural ingredients': 'Alleen de beste natuurlijke ingredienten',
  'No Preservatives': 'Geen conserveermiddelen',
  'Pure ingredients, no artificial additives': 'Pure ingredienten, geen kunstmatige toevoegingen',
  'Made with Love': 'Met liefde gemaakt',
  'Homemade': 'Huisgemaakt',
  'Premium Quality': 'Premium kwaliteit',
  'Small Batch Production': 'Productie in kleine batches',
  'Each batch is carefully crafted to ensure consistent quality and freshness. We never mass-produce.': 'Elke batch wordt zorgvuldig gemaakt om constante kwaliteit en versheid te garanderen. Wij produceren nooit op massale schaal.',
  'Clean Ingredients': 'Schone ingredienten',
  'No artificial preservatives, no refined sugars, no unnecessary additives. Just real, wholesome ingredients.': 'Geen kunstmatige conserveermiddelen, geen geraffineerde suikers, geen onnodige toevoegingen. Alleen echte, pure ingredienten.',
  'Nutrition That Nourishes': 'Voeding die echt voedt',
  'Our granola is packed with nutrients your body needs:': 'Onze granola zit vol voedingsstoffen die uw lichaam nodig heeft:',
  'Whole grain oats for sustained energy': 'Volkoren haver voor langdurige energie',
  'Nuts and seeds for healthy fats': 'Noten en zaden voor gezonde vetten',
  'Dried fruits for vitamins': 'Gedroogd fruit voor vitamines',
  'Natural honey for sweetness': 'Natuurlijke honing voor zoetheid',
  'High fiber for digestive health': 'Veel vezels voor een gezonde spijsvertering',
  'Eco-Friendly Packaging': 'Milieuvriendelijke verpakking',
  'Our packaging is recyclable and we\'re working towards fully compostable options.': 'Onze verpakkingen zijn recyclebaar en we werken toe naar volledig composteerbare opties.',
  'Start Your Day the Healthy Way': 'Begin uw dag op een gezonde manier',
  'Order now and experience the taste of homemade goodness.': 'Bestel nu en ervaar de smaak van huisgemaakte kwaliteit.',
  'Reviews': 'Beoordelingen',
  'Best granola I\'ve ever tasted! The Classic Honey is my daily breakfast now. You can taste the quality in every bite.': 'De beste granola die ik ooit heb geproefd! De klassieke honing is nu mijn dagelijkse ontbijt. Je proeft de kwaliteit in elke hap.',
  'I order the Breakfast Bundle every month. The variety is great and everything stays fresh. Love supporting local businesses!': 'Ik bestel de ontbijtbox elke maand. De variatie is geweldig en alles blijft vers. Ik steun graag lokale bedrijven!',
  'As someone with dietary restrictions, I appreciate the clean ingredients list. No hidden additives. Just pure, delicious granola.': 'Als iemand met dieetbeperkingen waardeer ik de schone ingredientenlijst. Geen verborgen toevoegingen. Alleen pure, heerlijke granola.',
  'The energy bars are perfect for my morning runs. Natural ingredients with real energy. Much better than commercial bars.': 'De energierepen zijn perfect voor mijn ochtendruns. Natuurlijke ingredienten met echte energie. Veel beter dan commerciele repen.',
  'Nutritionist, Amsterdam': 'Voedingsdeskundige, Amsterdam',
  'Fitness Enthusiast, Rotterdam': 'Sportliefhebber, Rotterdam'
};

const ROOTS_CLEANUP_NL_TEXT_TRANSLATIONS = {
  'Roots Clean Up B.V. - Amsterdam Cleaning Since 2019 | Roots Group': 'Roots Clean Up B.V. - Schoonmaak in Amsterdam sinds 2019 | Roots Group',
  'Trusted Since 2019': 'Vertrouwd sinds 2019',
  'Founded in 2019, maintaining 98% client retention with expert residential, commercial, and eco-friendly cleaning solutions across Amsterdam.': 'Opgericht in 2019, met 98% klantbehoud dankzij deskundige schoonmaakoplossingen voor woningen, bedrijven en milieuvriendelijke reiniging in heel Amsterdam.',
  'About Us': 'Over ons',
  'Roots Clean Up B.V. was the first company in the Roots Group portfolio, founded with a simple mission: deliver exceptional cleaning services that exceed expectations every single time.': 'Roots Clean Up B.V. was het eerste bedrijf in het portfolio van Roots Group, opgericht met een eenvoudige missie: uitzonderlijke schoonmaakdiensten leveren die elke keer weer verwachtingen overtreffen.',
  'Since 2019, we\'ve cleaned over 83 homes, maintained 98% client retention, and built lasting relationships with 17+ regular clients. Our secret? Reliable staff, customized cleaning plans, and eco-certified products that are safe for your family and the planet.': 'Sinds 2019 hebben wij meer dan 83 woningen schoongemaakt, 98% klantbehoud gerealiseerd en duurzame relaties opgebouwd met 17+ vaste klanten. Ons geheim? Betrouwbaar personeel, maatwerkplannen en eco-gecertificeerde producten die veilig zijn voor uw gezin en de planeet.',
  '5-Star Reviews': '5-sterrenbeoordelingen',
  'Homes Cleaned': 'Woningen schoongemaakt',
  'Regular Clients': 'Vaste klanten',
  'Client Retention': 'Klantbehoud',
  'What We Offer': 'Wat wij bieden',
  'Regular home cleaning tailored to your lifestyle and preferences.': 'Regelmatige schoonmaak van uw woning, afgestemd op uw levensstijl en voorkeuren.',
  'Green/Eco Cleaning': 'Groene/eco schoonmaak',
  'Environmentally certified products safe for your family.': 'Milieugecertificeerde producten die veilig zijn voor uw gezin.',
  'Move-in/out Cleaning': 'Schoonmaak bij verhuizing',
  'Make your transition stress-free with thorough cleaning.': 'Maak uw verhuizing stressvrij met grondige schoonmaak.',
  'School Cleaning': 'Schoonmaak voor scholen',
  'Educational facilities kept healthy and hygienic.': 'Onderwijslocaties schoon, gezond en hygienisch gehouden.',
  'Handyman Services': 'Klusdiensten',
  'Minor repairs and maintenance alongside cleaning.': 'Kleine reparaties en onderhoud naast de schoonmaak.',
  'How It Works': 'Hoe het werkt',
  'Book Your Cleaning in 3 Easy Steps': 'Boek uw schoonmaak in 3 eenvoudige stappen',
  'Contact us via phone, email, or our online form to discuss your cleaning needs.': 'Neem contact op via telefoon, e-mail of ons online formulier om uw schoonmaakbehoefte te bespreken.',
  'Customize Your Plan': 'Stel uw plan samen',
  'We\'ll create a tailored cleaning plan that fits your schedule and requirements.': 'Wij maken een schoonmaakplan op maat dat past bij uw planning en wensen.',
  'Enjoy the Sparkle': 'Geniet van het resultaat',
  'Sit back and relax while our team transforms your space.': 'Leun achterover en ontspan terwijl ons team uw ruimte transformeert.',
  'Hear From Our Clients': 'Luister naar onze klanten',
  'I\'ve been using Roots Clean Up for over two years now. They\'re always on time, incredibly thorough, and their eco-friendly products give me peace of mind with kids at home.': 'Ik gebruik Roots Clean Up nu al meer dan twee jaar. Ze zijn altijd op tijd, werken ontzettend grondig en hun milieuvriendelijke producten geven me rust met kinderen in huis.',
  'Regular Client, Amsterdam West': 'Vaste klant, Amsterdam West',
  'Our office has never looked better since we switched to Roots Clean Up. The team is professional, reliable, and their attention to detail is impressive.': 'Ons kantoor heeft er nog nooit zo goed uitgezien sinds wij zijn overgestapt naar Roots Clean Up. Het team is professioneel, betrouwbaar en hun oog voor detail is indrukwekkend.',
  'Office Manager': 'Office manager',
  'When we moved into our new apartment, Roots Clean Up made it spotless. They even handled some handyman tasks we needed done. Fantastic all-around service!': 'Toen we naar ons nieuwe appartement verhuisden, maakte Roots Clean Up alles vlekkeloos schoon. Ze namen zelfs enkele klusjes mee die nog gedaan moesten worden. Fantastische service in de breedte!',
  'Move-in Cleaning Client': 'Klant voor verhuisschoonmaak',
  'Ready for a Cleaner Space?': 'Klaar voor een schonere ruimte?',
  'Join our 17+ regular clients and experience the Roots Clean Up difference.': 'Sluit u aan bij onze 17+ vaste klanten en ervaar het verschil van Roots Clean Up.'
};

const ROOTS_SERVICES_NL_TEXT_TRANSLATIONS = {
  'Roots Services B.V. - HVAC, Electrical, Solar & Facility Management Amsterdam | Roots Group': 'Roots Services B.V. - HVAC, elektra, zonne-energie & facilitair beheer Amsterdam | Roots Group',
  'Your Complete Facility Partner': 'Uw complete partner voor faciliteiten',
  'Complete building and facility management solutions. HVAC, electrical, solar, plumbing, and industrial services - 1.1M+ service hours completed across Amsterdam.': 'Complete oplossingen voor gebouw- en facilitair beheer. HVAC, elektra, zonne-energie, loodgieterswerk en industriele diensten - 1,1M+ service-uren voltooid in heel Amsterdam.',
  'About Us': 'Over ons',
  'Roots Services B.V. is your one-stop solution for all building and facility management needs. From HVAC installations to electrical work, solar energy solutions to certified plumbing - we handle it all with precision and professionalism.': 'Roots Services B.V. is uw totaaloplossing voor alle behoeften op het gebied van gebouw- en facilitair beheer. Van HVAC-installaties tot elektra, van zonne-energie tot gecertificeerd loodgieterswerk - wij regelen alles met precisie en professionaliteit.',
  'With over 1.1 million service hours completed, 30+ major projects delivered, and a team of 15+ certified specialists, we\'ve built a reputation for excellence across Amsterdam and beyond.': 'Met meer dan 1,1 miljoen afgeronde service-uren, 30+ grote projecten en een team van 15+ gecertificeerde specialisten hebben wij een sterke reputatie opgebouwd in Amsterdam en daarbuiten.',
  'Our Expertise': 'Onze expertise',
  'Comprehensive Facility Solutions': 'Complete facilitaire oplossingen',
  'HVAC & Climate Control': 'HVAC & klimaatbeheersing',
  'AC/Cooling Systems': 'Airconditioning/koelsystemen',
  'VRF/VRV Systems': 'VRF/VRV-systemen',
  'Gas Heating': 'Gasverwarming',
  'Climate Control Solutions': 'Klimaatoplossingen',
  'Electrical & Solar Energy': 'Elektra & zonne-energie',
  'Electrical Installations': 'Elektrische installaties',
  'Electrical Maintenance': 'Elektrisch onderhoud',
  'Solar Panels (PV)': 'Zonnepanelen (PV)',
  'EV Charging Stations': 'Laadstations voor EV',
  'Energy Audits': 'Energie-audits',
  'Plumbing & Carpentry': 'Loodgieterswerk & timmerwerk',
  'Certified Plumbing': 'Gecertificeerd loodgieterswerk',
  'Pipe Installations': 'Leidinginstallaties',
  'Carpentry Services': 'Timmerdiensten',
  'Renovations': 'Renovaties',
  'Repair Work': 'Reparatiewerk',
  'Housekeeping & Facility Management': 'Housekeeping & facilitair beheer',
  'Housekeeping Services': 'Housekeepingdiensten',
  'Property Management Company': 'Vastgoedbeheerbedrijf',
  'Regular Maintenance': 'Regulier onderhoud',
  'Emergency Repairs': 'Spoedreparaties',
  'Smart Building Systems': 'Slimme gebouwsystemen',
  'Construction Support': 'Bouwondersteuning',
  'Construction Cleaning': 'Bouwschoonmaak',
  'Site Preparation': 'Voorbereiding van locaties',
  'Site Cleanup': 'Opruimen van locaties',
  'Equipment Operation': 'Bediening van apparatuur',
  'Project Coordination': 'Projectcoordinatie',
  'Warehouse Staffing': 'Magazijnpersoneel',
  'Logistics Staffing': 'Logistiek personeel',
  'Labor Support': 'Arbeidsondersteuning',
  'Custom Solutions': 'Maatwerkoplossingen',
  'Quality Guaranteed': 'Kwaliteit gegarandeerd',
  'Need Facility Management Solutions?': 'Heeft u oplossingen voor facilitair beheer nodig?',
  'From HVAC to solar, cleaning to construction support - we\'ve got you covered.': 'Van HVAC tot zonne-energie, van schoonmaak tot bouwondersteuning - wij staan voor u klaar.',
  'What Our Partners Say': 'Wat onze partners zeggen',
  'Our team of certified professionals delivers consistently high-quality results across all service categories. Here\'s how our clients rate our performance:': 'Ons team van gecertificeerde professionals levert consequent resultaten van hoge kwaliteit in alle servicecategorieen. Zo beoordelen onze klanten onze prestaties:',
  'Excellence Across All Services': 'Excellentie in alle diensten',
  'Certified Technicians': 'Gecertificeerde technici',
  'Projects Completed': 'Projecten voltooid',
  'Service Hours': 'Service-uren',
  'Partners': 'Partners',
  'Employees': 'Medewerkers',
  'Roots Services installed our entire solar panel system and EV charging infrastructure. Their technical expertise and project management were exemplary. Highly recommend for any energy projects.': 'Roots Services heeft ons volledige zonnepanelenstelsel en de laadinfrastructuur voor EV geinstalleerd. Hun technische expertise en projectmanagement waren voorbeeldig. Sterk aanbevolen voor elk energieproject.',
  'Building Owner': 'Gebouweigenaar',
  'The industrial cleaning team from Roots Services transformed our warehouse. The post-construction cleanup was thorough, and they\'ve continued with regular maintenance ever since.': 'Het team voor industriele schoonmaak van Roots Services heeft ons magazijn volledig getransformeerd. De schoonmaak na de bouw was grondig en sindsdien verzorgen ze ook het reguliere onderhoud.',
  'Logistics Manager': 'Logistiek manager',
  'The VRF system installation by Roots Services has significantly improved our building\'s energy efficiency. Their team was professional from initial consultation to final commissioning.': 'De installatie van het VRF-systeem door Roots Services heeft de energie-efficiency van ons gebouw sterk verbeterd. Hun team werkte professioneel van het eerste advies tot de oplevering.',
  'Building Manager': 'Gebouwbeheerder',
  'Their facility management team handles everything from housekeeping to electrical maintenance for our office complex. One point of contact for all our needs - it\'s incredibly efficient.': 'Hun team voor facilitair beheer regelt alles voor ons kantoorcomplex, van housekeeping tot elektrisch onderhoud. Een contactpunt voor al onze behoeften - ontzettend efficient.',
  'Facility Director, Commercial Complex': 'Facilitair directeur, commercieel complex',
  'We\'ve partnered with Roots Services for all our HVAC needs across multiple properties. Their response time is excellent, and their technicians are always professional and knowledgeable.': 'Wij werken met Roots Services samen voor al onze HVAC-behoeften in meerdere panden. Hun reactietijd is uitstekend en hun technici zijn altijd professioneel en kundig.',
  'General Contractor': 'Hoofdaannemer',
  'We\'ve used Roots Services for plumbing and carpentry work on several renovation projects. Their craftsmanship is excellent, and they always complete work on schedule.': 'Wij hebben Roots Services ingezet voor loodgieters- en timmerwerk bij meerdere renovatieprojecten. Hun vakmanschap is uitstekend en ze leveren altijd op tijd.'
};

const SUSTAINABILITY_NL_TEXT_TRANSLATIONS = {
  'Our Commitment': 'Onze belofte',
  'Rooted in Responsibility': 'Geworteld in verantwoordelijkheid',
  'Growing our business while respecting our planet. Sustainability isn\'t just a goal - it\'s woven into everything we do.': 'Ons bedrijf laten groeien met respect voor onze planeet. Duurzaamheid is niet alleen een doel - het zit verweven in alles wat wij doen.',
  'Our Philosophy': 'Onze filosofie',
  'At Roots Group, our name reflects our values. Just as roots sustain and nourish a tree, we believe businesses must sustain and nourish the communities and environments they operate in.': 'Bij Roots Group weerspiegelt onze naam onze waarden. Net zoals wortels een boom voeden en dragen, geloven wij dat bedrijven de gemeenschappen en omgevingen waarin zij werken moeten ondersteunen en versterken.',
  'Our sustainability commitment spans across all five of our companies - from the eco-friendly products we use in cleaning services to the green energy solutions we install, from the mindful sourcing of our food products to the natural ingredients in our healthy snacks.': 'Onze duurzaamheidsbelofte strekt zich uit over al onze vijf bedrijven - van de milieuvriendelijke producten die wij gebruiken in schoonmaakdiensten tot de groene energieoplossingen die wij installeren, van verantwoorde inkoop van voedingsproducten tot de natuurlijke ingredienten in onze gezonde snacks.',
  'Four Pillars of Sustainability': 'Vier pijlers van duurzaamheid',
  'Green Cleaning': 'Groene schoonmaak',
  '100% eco-friendly cleaning products, microfiber technology that reduces water and chemical use, and efficient route planning to minimize vehicle emissions.': '100% milieuvriendelijke schoonmaakproducten, microvezeltechnologie die water- en chemicaliengebruik vermindert, en efficiente routeplanning om uitstoot te beperken.',
  'Renewable Energy': 'Hernieuwbare energie',
  'Solar panel installations, EV charging stations, energy-efficient HVAC systems, and smart building solutions that reduce energy consumption by up to 40%.': 'Installatie van zonnepanelen, laadstations voor EV, energiezuinige HVAC-systemen en slimme gebouwoplossingen die het energieverbruik tot 40% verlagen.',
  'Responsible Sourcing': 'Verantwoorde inkoop',
  'Partnering with suppliers who share our values, reducing plastic packaging, and optimizing delivery routes to minimize our carbon footprint.': 'Samenwerken met leveranciers die onze waarden delen, minder plastic verpakkingen gebruiken en leverroutes optimaliseren om onze CO2-voetafdruk te verkleinen.',
  'Natural & Organic': 'Natuurlijk & biologisch',
  '100% natural ingredients, no preservatives, recyclable packaging, and support for organic farming practices through ingredient sourcing.': '100% natuurlijke ingredienten, geen conserveermiddelen, recyclebare verpakkingen en ondersteuning van biologische landbouw via onze ingredienteninkoop.',
  'Green Initiatives in Action': 'Groene initiatieven in actie',
  'Across Our Companies': 'Binnen onze bedrijven',
  'Eco-Friendly Products': 'Milieuvriendelijke producten',
  'Roots Clean Up uses biodegradable, non-toxic cleaning products that are safe for families, pets, and the environment. We continuously research and adopt greener alternatives without compromising cleaning effectiveness.': 'Roots Clean Up gebruikt biologisch afbreekbare, niet-giftige schoonmaakproducten die veilig zijn voor gezinnen, huisdieren en het milieu. Wij blijven groenere alternatieven onderzoeken en toepassen zonder in te leveren op schoonmaakkwaliteit.',
  'Green Energy Solutions': 'Groene energieoplossingen',
  'Roots Services actively promotes renewable energy adoption through solar panel installations, EV charging infrastructure, and energy-efficient HVAC systems. We help businesses and homes reduce their carbon footprint.': 'Roots Services stimuleert actief het gebruik van hernieuwbare energie via zonnepanelen, laadinfrastructuur voor EV en energiezuinige HVAC-systemen. Wij helpen bedrijven en woningen hun CO2-voetafdruk te verlagen.',
  'Sustainable Practices': 'Duurzame werkwijzen',
  'Across all operations, we minimize waste through recycling programs, digital documentation, and efficient resource management. Our packaging is recyclable, and we\'re working towards compostable options for food products.': 'Binnen al onze activiteiten beperken wij afval via recyclingprogramma\'s, digitale documentatie en efficient beheer van middelen. Onze verpakkingen zijn recyclebaar en we werken aan composteerbare opties voor voedingsproducten.',
  'Community Impact': 'Impact op de gemeenschap',
  'We believe in giving back. From employing local talent to supporting community initiatives, we invest in the neighborhoods we serve. Sustainability includes social responsibility.': 'Wij geloven in teruggeven. Van het aannemen van lokaal talent tot het ondersteunen van initiatieven in de gemeenschap: wij investeren in de wijken die wij bedienen. Duurzaamheid omvat ook sociale verantwoordelijkheid.',
  'Our Impact': 'Onze impact',
  'Solar Projects Installed': 'Geinstalleerde zonneprojecten',
  'Average Energy Savings': 'Gemiddelde energiebesparing',
  'Preservatives in Mom\'s Products': 'Conserveermiddelen in de producten van Mom\'s',
  'Eco-Conscious': 'Milieubewust',
  'Sustainable Employment': 'Duurzame werkgelegenheid',
  'Fair wages, skills development programs, and promoting diversity in the workforce. We invest in people, creating sustainable career paths.': 'Eerlijke lonen, programma\'s voor vaardigheidsontwikkeling en het bevorderen van diversiteit op de werkvloer. Wij investeren in mensen en creeren duurzame loopbaanpaden.',
  'Looking Ahead': 'Vooruitblik',
  'Our Sustainability Goals': 'Onze duurzaamheidsdoelen',
  '2025 Goal': 'Doel 2025',
  '100% recyclable or compostable packaging for all food products from Uni Foods and Mom\'s Natural Foods.': '100% recyclebare of composteerbare verpakkingen voor alle voedingsproducten van Uni Foods en Mom\'s Natural Foods.',
  '2026 Goal': 'Doel 2026',
  'Transition all delivery vehicles to electric or hybrid options across the Roots Group.': 'Alle leveringsvoertuigen binnen Roots Group omzetten naar elektrische of hybride opties.',
  '2027 Goal': 'Doel 2027',
  'Achieve carbon-neutral operations across all Roots Group companies.': 'CO2-neutrale activiteiten realiseren binnen alle bedrijven van Roots Group.',
  'Together for a Greener Future': 'Samen voor een groenere toekomst',
  'Sustainability is a journey we\'re on together. Whether you\'re a customer choosing eco-friendly services, a partner helping us reduce emissions, or an employee bringing new green ideas - you\'re part of our mission.': 'Duurzaamheid is een reis die wij samen maken. Of u nu klant bent die kiest voor milieuvriendelijke diensten, een partner die helpt uitstoot te verminderen, of een medewerker met nieuwe groene ideeen - u maakt deel uit van onze missie.',
  'Join Our Mission': 'Sluit u aan bij onze missie',
  'Partner with companies that care about the future.': 'Werk samen met bedrijven die om de toekomst geven.',
  'We welcome ideas, partnerships, and collaborations that help us do better for our planet.': 'Wij verwelkomen ideeen, samenwerkingen en partnerschappen die ons helpen beter te doen voor onze planeet.'
};

const UNI_FOODS_NL_TEXT_TRANSLATIONS = {
  'Uni Foods - Premium Ethnic Groceries Across the Netherlands | Roots Group': 'Uni Foods - Premium internationale boodschappen in heel Nederland | Roots Group',
  'Authentic Flavors, Premium Quality': 'Authentieke smaken, premium kwaliteit',
  'Premium ethnic groceries from around the world. Subcontinental, Korean, Chinese, and Japanese ingredients delivered fresh across the Netherlands.': 'Premium internationale boodschappen van over de hele wereld. Subcontinentale, Koreaanse, Chinese en Japanse ingredienten vers geleverd in heel Nederland.',
  'About Uni Foods': 'Over Uni Foods',
  'Uni Foods is your gateway to authentic flavors from across the globe. We specialize in premium ethnic groceries, bringing the finest ingredients from Pakistan, Korea, China, and Japan directly to your doorstep.': 'Uni Foods is uw toegang tot authentieke smaken van over de hele wereld. Wij zijn gespecialiseerd in premium internationale boodschappen en brengen de beste ingredienten uit Pakistan, Korea, China en Japan direct bij u thuis.',
  'We import directly from trusted suppliers in origin countries, ensuring freshness and competitive prices.': 'Wij importeren rechtstreeks van vertrouwde leveranciers in de landen van herkomst, zodat wij versheid en scherpe prijzen kunnen garanderen.',
  'We understand the importance of authentic ingredients for cultural cuisines. Your traditions matter to us.': 'Wij begrijpen hoe belangrijk authentieke ingredienten zijn voor culturele keukens. Uw tradities zijn belangrijk voor ons.',
  'Why Choose Us': 'Waarom voor ons kiezen',
  'Direct Imports': 'Directe import',
  'Sourced directly from origin countries': 'Rechtstreeks ingekocht uit de landen van herkomst',
  'Quality Assured': 'Kwaliteit gewaarborgd',
  'Every product is hand-selected for authenticity and quality. We test everything before adding it to our catalog.': 'Elk product wordt met de hand geselecteerd op authenticiteit en kwaliteit. Wij testen alles voordat het in ons assortiment komt.',
  'Community Focused': 'Gericht op de gemeenschap',
  'On qualifying orders across the Netherlands': 'Bij bestellingen die in aanmerking komen in heel Nederland',
  'Carefully Curated': 'Zorgvuldig geselecteerd',
  'Product Categories': 'Productcategorieen',
  'Shop by Cuisine': 'Winkel per keuken',
  'Authentic spices, lentils, rice, flours, pickles, and ready-to-eat meals from Pakistan and India.': 'Authentieke kruiden, linzen, rijst, meelsoorten, pickles en kant-en-klare maaltijden uit Pakistan en India.',
  'Premium Korean ramen, kimchi, gochujang, sauces, snacks, and K-food favorites.': 'Premium Koreaanse ramen, kimchi, gochujang, sauzen, snacks en K-food favorieten.',
  'Traditional Chinese ingredients - noodles, sauces, seasonings, teas, and specialty items.': 'Traditionele Chinese ingredienten - noedels, sauzen, smaakmakers, thee en specialiteiten.',
  'Premium Japanese pantry staples - miso, sushi rice, nori, wasabi, and more.': 'Premium Japanse basisproducten - miso, sushirijst, nori, wasabi en meer.',
  'Pantry Essentials': 'Basisvoorraad',
  'Everyday cooking essentials - oils, flours, canned goods, and cooking basics.': 'Dagelijkse kookbenodigdheden - olie, meelsoorten, blikproducten en basisingredienten.',
  'Fresh & Frozen': 'Vers en diepvries',
  'Temperature-controlled fresh vegetables, frozen meats, seafood, and ready meals.': 'Temperatuurgecontroleerde verse groenten, diepvriesvlees, zeevruchten en kant-en-klaarmaaltijden.',
  'Ready to Explore World Flavors?': 'Klaar om wereldse smaken te ontdekken?',
  'Shop our curated collection of premium ethnic groceries. Free shipping on qualifying orders.': 'Winkel in onze zorgvuldig samengestelde collectie premium internationale boodschappen. Gratis verzending bij bestellingen die in aanmerking komen.',
  'The Uni Foods Difference': 'Het verschil van Uni Foods',
  'Finally found a place in Netherlands with authentic Pakistani spices! The quality is exactly like back home. My biryani has never tasted better!': 'Eindelijk een plek in Nederland gevonden met authentieke Pakistaanse kruiden! De kwaliteit is precies zoals thuis. Mijn biryani heeft nog nooit zo goed gesmaakt!',
  'The Korean ramen selection is amazing! They have brands I couldn\'t find anywhere else in the Netherlands. Fast delivery too!': 'Het assortiment Koreaanse ramen is geweldig! Ze hebben merken die ik nergens anders in Nederland kon vinden. En de levering is ook snel!',
  'Great selection of Japanese ingredients. The miso paste and sushi rice are top quality. Free shipping makes it even better!': 'Geweldige selectie Japanse ingredienten. De misopasta en sushirijst zijn van topkwaliteit. Gratis verzending maakt het nog beter!',
  'The fresh vegetables arrival was perfectly packaged. Everything stayed fresh during delivery. Will definitely order again!': 'De levering van verse groente was perfect verpakt. Alles bleef vers tijdens het transport. Ik bestel zeker opnieuw!',
  'Restaurant Owner, Den Haag': 'Restauranteigenaar, Den Haag'
};

const NL_TEXT_TRANSLATIONS = {
  ...COMMON_NL_TEXT_TRANSLATIONS,
  ...INDEX_NL_TEXT_TRANSLATIONS,
  ...ABOUT_NL_TEXT_TRANSLATIONS,
  ...SERVICES_NL_TEXT_TRANSLATIONS,
  ...CAREERS_NL_TEXT_TRANSLATIONS,
  ...CONTACT_NL_TEXT_TRANSLATIONS,
  ...ARBEXO_NL_TEXT_TRANSLATIONS,
  ...BUSINESSES_NL_TEXT_TRANSLATIONS,
  ...MOMS_NL_TEXT_TRANSLATIONS,
  ...ROOTS_CLEANUP_NL_TEXT_TRANSLATIONS,
  ...ROOTS_SERVICES_NL_TEXT_TRANSLATIONS,
  ...SUSTAINABILITY_NL_TEXT_TRANSLATIONS,
  ...UNI_FOODS_NL_TEXT_TRANSLATIONS
};

function normalizeTranslationKey(text) {
  return String(text || '')
    .replace(/\u00a0/g, ' ')
    .replace(/Â/g, '')
    .replace(/â€”|â€“|—|–/g, ' - ')
    .replace(/Â·|·/g, ' - ')
    .replace(/â€¢|•/g, ' ')
    .replace(/â‚¬|€/g, ' EUR')
    .replace(/\s+/g, ' ')
    .trim();
}

function getSafeLocalStorage() {
  try {
    const storage = window.localStorage;
    const probeKey = '__roots_lang_probe__';
    storage.setItem(probeKey, '1');
    storage.removeItem(probeKey);
    return storage;
  } catch (error) {
    return null;
  }
}

class LanguageSwitcher {
  constructor() {
    this.storage = getSafeLocalStorage();
    this.currentLang = this.storage?.getItem('roots-lang') || 'en';
    this.textNodeOriginals = new WeakMap();
    this.attributeOriginals = new WeakMap();
    this.originalDocumentTitle = document.title;
    this.originalHtmlLang = document.documentElement.lang || 'en';
    this.init();
  }

  init() {
    this.setupLanguageButton();
    this.applyLanguage(this.currentLang);
  }

  setupLanguageButton() {
    const injectWhenReady = () => {
      const navbar = document.querySelector('.navbar__actions');
      if (!navbar) return false;

      this.injectLanguageButton();
      this.applyLanguage(this.currentLang);
      return true;
    };

    if (injectWhenReady()) return;

    let attempts = 0;
    const checkInterval = setInterval(() => {
      attempts += 1;
      if (injectWhenReady() || attempts >= 50) {
        clearInterval(checkInterval);
      }
    }, 100);
  }

  injectLanguageButton() {
    const navbar = document.querySelector('.navbar__actions');
    if (navbar && !document.getElementById('lang-switcher')) {
      const switcher = document.createElement('div');
      switcher.id = 'lang-switcher';
      switcher.className = 'language-switcher';
      switcher.innerHTML = `
        <button class="lang-btn lang-btn--en ${this.currentLang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
        <button class="lang-btn lang-btn--nl ${this.currentLang === 'nl' ? 'active' : ''}" data-lang="nl">NL</button>
      `;

      switcher.addEventListener('click', event => {
        const btn = event.target.closest('.lang-btn');
        if (!btn) return;
        this.switchLanguage(btn.dataset.lang);
      });

      navbar.insertBefore(switcher, navbar.firstChild);
    }
  }

  switchLanguage(lang) {
    this.currentLang = lang;
    this.storage?.setItem('roots-lang', lang);
    this.applyLanguage(lang);
  }

  updateButtonStates() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === this.currentLang);
    });
  }

  applyLanguage(lang) {
    const translations = UI_TRANSLATIONS[lang];
    if (!translations) return;

    document.documentElement.lang = lang === 'nl' ? 'nl' : this.originalHtmlLang;
    this.updateNavLinks(translations);
    this.updateDataI18n(lang);
    this.updateStaticText(lang);
    this.updateAttributes(lang);
    this.updateMetadata(lang);
    this.updateButtonStates();

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  updateNavLinks(translations) {
    const navLinks = {
      'index.html': translations.home,
      'about.html': translations.about,
      'businesses.html': translations.our_businesses,
      'services.html': translations.services,
      'sustainability.html': translations.sustainability,
      'careers.html': translations.careers,
      'contact.html': translations.contact
    };

    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      const label = navLinks[href];
      if (!label) return;

      const icon = link.querySelector('i, svg');
      if (!icon) {
        link.textContent = label;
        return;
      }

      const labelNode = Array.from(link.childNodes).find(node =>
        node.nodeType === Node.TEXT_NODE && node.textContent.trim()
      );

      if (labelNode) {
        labelNode.textContent = `${label} `;
      } else {
        link.insertBefore(document.createTextNode(`${label} `), icon);
      }
    });

    const contactBtn = document.querySelector('.navbar__actions .btn--primary');
    if (contactBtn && !contactBtn.id?.includes('lang')) {
      contactBtn.textContent = translations.contact_us;
    }
  }

  updateDataI18n(lang) {
    const dictionary = UI_TRANSLATIONS[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const text = dictionary[key];
      if (!text) return;

      if (el.tagName === 'INPUT' && el.type === 'button') {
        el.value = text;
      } else {
        el.textContent = text;
      }
    });
  }

  updateStaticText(lang) {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: node => {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          if (!/[A-Za-z]/.test(node.textContent || '')) return NodeFilter.FILTER_REJECT;
          if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'IFRAME', 'SVG', 'PATH', 'TEXTAREA'].includes(parent.tagName)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    let node = walker.nextNode();
    while (node) {
      this.translateTextNode(node, lang);
      node = walker.nextNode();
    }
  }

  translateTextNode(node, lang) {
    if (!this.textNodeOriginals.has(node)) {
      this.textNodeOriginals.set(node, node.textContent);
    }

    const original = this.textNodeOriginals.get(node);
    if (lang === 'en') {
      node.textContent = original;
      return;
    }

    const leading = (original.match(/^\s*/) || [''])[0];
    const trailing = (original.match(/\s*$/) || [''])[0];
    const core = original.trim();
    if (!core) return;

    node.textContent = leading + this.translateString(core, lang) + trailing;
  }

  updateAttributes(lang) {
    document.querySelectorAll('*').forEach(el => {
      ['placeholder', 'aria-label', 'title', 'alt'].forEach(attr => {
        if (!el.hasAttribute(attr)) return;
        const original = this.getOriginalAttribute(el, attr);
        const translated = lang === 'en' ? original : this.translateString(original, lang);
        el.setAttribute(attr, translated);
      });
    });
  }

  getOriginalAttribute(el, attr) {
    let store = this.attributeOriginals.get(el);
    if (!store) {
      store = {};
      this.attributeOriginals.set(el, store);
    }

    if (!(attr in store)) {
      store[attr] = el.getAttribute(attr);
    }

    return store[attr];
  }

  updateMetadata(lang) {
    document.title = lang === 'en'
      ? this.originalDocumentTitle
      : this.translateString(this.originalDocumentTitle, lang);

    document
      .querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]')
      .forEach(meta => {
        const original = this.getOriginalAttribute(meta, 'content');
        const translated = lang === 'en' ? original : this.translateString(original, lang);
        meta.setAttribute('content', translated);
      });
  }

  translateString(text, lang) {
    if (lang !== 'nl') return text;
    const normalized = normalizeTranslationKey(text);
    return NL_TEXT_TRANSLATIONS[normalized] || text;
  }

  t(key) {
    return UI_TRANSLATIONS[this.currentLang][key] || key;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.languageSwitcher = new LanguageSwitcher();
  });
} else {
  window.languageSwitcher = new LanguageSwitcher();
}

function t(key) {
  return window.languageSwitcher ? window.languageSwitcher.t(key) : key;
}
