
import React from 'react';

export const MentionsLegales: React.FC = () => (
  <div className="pt-32 pb-24 container mx-auto px-4 max-w-4xl">
    <h1 className="text-3xl font-bold text-navy mb-12 uppercase tracking-tight">MENTIONS LÉGALES ET CONDITIONS GÉNÉRALES D'UTILISATION DU SITE INTERNET</h1>
    
    <div className="space-y-10 text-sm text-lightGray leading-relaxed">
      
      {/* PREAMBULE */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">PRÉAMBULE</h2>
        <p>
          La dernière version de ce site a été mise en ligne le <span className="font-bold text-navy">19 février 2026</span> et les mises à jour éditoriales sont effectuées régulièrement. Les présentes informations peuvent être modifiées à tout moment par Primmo Capital. Nous vous conseillons en conséquence de les consulter régulièrement.
        </p>
        <p>Le site est soumis à la loi française.</p>
      </section>

      {/* OBJET */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">Objet de la Politique de Confidentialité</h2>
        <p>
          Notre Politique de Confidentialité a pour objet de préciser l’usage des données à caractère personnel collectées et traitées à partir du site Internet, accessible à l’adresse <span className="font-bold">www.primmocapital.fr</span> (ci-après désigné par « le Site Internet »), mis à disposition des internautes (ci-après désignés par les « Utilisateurs »).
        </p>
      </section>

      {/* IDENTIFICATION */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">Identification du propriétaire et de l’éditeur du Site Internet</h2>
        <div className="bg-gray-50 p-6 rounded-lg border border-beige space-y-2">
          <p>Le Site Internet est la propriété de la société <span className="font-bold text-navy">Primmo Capital</span>, SAS au capital de 1 000 €.</p>
          <p><span className="font-bold">Siège social :</span> 12 Rue de Trévise, 75009, Paris</p>
          <p><span className="font-bold">RCS :</span> 941 812 935 R.C.S. Toulouse</p>
          <p><span className="font-bold">SIRET :</span> 94181293500018</p>
          <p><span className="font-bold">Code NAF :</span> 6831Z</p>
          <p><span className="font-bold">Téléphone :</span> 06.71.02.52.99</p>
        </div>
      </section>

      {/* DIRECTION */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">Directeur de la Publication</h2>
        <p>
          Le directeur de la publication du Site Internet est Primmo Capital, représenté par <span className="font-bold text-navy">Monsieur Paul Gagnolet</span>, Directeur Général.
        </p>
        <p><span className="font-bold">Responsable de la conformité :</span> Paul Gagnolet</p>
      </section>

      {/* HEBERGEUR */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">Hébergeur du site</h2>
        <p><span className="font-bold">Nom de l’hébergeur :</span> Hostinger International Ltd, société privée à responsabilité limitée de Chypre</p>
        <p><span className="font-bold">Siège social :</span> 61 Lordou Vironos str. 6023 Larnaca, Chypre</p>
        <p><span className="font-bold">Site web :</span> <a href="https://www.hostinger.fr/" target="_blank" rel="noopener noreferrer" className="text-navy underline hover:text-opacity-70">https://www.hostinger.fr/</a></p>
      </section>

      {/* RECLAMATIONS */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">Traitement des réclamations</h2>
        <p>Pour toute réclamation relevant de notre activité, vous pouvez adresser un courrier à :</p>
        <p className="font-bold text-navy pl-4">Primmo Capital, Service Réclamations, 12 Rue de Trévise, 75009, Paris</p>
        <p>ou par mail à : <span className="font-bold text-navy">contact@primmocapital.fr</span></p>
        <p>
          Si la réponse apportée n’est pas satisfaisante, nous mettons à la disposition des clients un service de médiation, conforme aux articles L.611-1 à L.616-3 du Code de la Consommation.
        </p>
      </section>

      {/* TRACFIN */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">Lutte anti-blanchiment et contre le financement du terrorisme</h2>
        <p>
          Primmo Capital ha mis en place un dispositif de vigilance pour chaque relation d’affaires avec nomination d’un correspondant et d’un déclarant <span className="font-bold uppercase">Tracfin</span>.
        </p>
        <p>
          Cette procédure est destinée à lutter contre le blanchiment des capitaux et le financement du terrorisme. En cas de soupçons, Primmo Capital s’engage à déclarer toutes opérations suspectes à TRACFIN (Service de traitement du renseignement et action contre les circuits financiers clandestins).
        </p>
      </section>

      {/* CGU */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">Conditions Générales d’Utilisation</h2>
        <p>
          L’Utilisateur reconnait avoir pris connaissance des présentes mentions légales et les accepte sans réserve. Il s’engage à utiliser le site à des fins exclusives de consultation des offres présentées par Primmo Capital.
        </p>
        <p>
          Primmo Capital met tout en œuvre pour fournir un contenu fiable mais ne saurait être tenu responsable des erreurs, omissions ou inexactitudes présentes sur le Site Internet.
        </p>
      </section>

      {/* PROPRIETE INTELLECTUELLE */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">Propriété Intellectuelle</h2>
        <p>
          L’ensemble du contenu du site (textes, images, logos, bases de données, etc.) constitue une œuvre protégée par les lois sur la propriété intellectuelle.
        </p>
        <p className="font-bold">
          Toute reproduction, diffusion, extraction ou réutilisation, partielle ou totale, est strictement interdite sans l’autorisation expresse de Primmo Capital.
        </p>
      </section>

      {/* SIMULATEURS */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">Simulateurs</h2>
        <p>
          Le site peut proposer des simulateurs à titre informatif. Primmo Capital ne garantit pas leur exactitude et ne saurait être tenu responsable des décisions prises sur la base des résultats fournis par ces outils.
        </p>
      </section>

      {/* CONTACT FINAL */}
      <section className="pt-8 border-t border-beige">
        <h2 className="text-xl font-bold text-navy mb-4">Contact</h2>
        <div className="space-y-1">
          <p className="font-bold">Primmo Capital</p>
          <p>12 Rue de Trévise, 75009, Paris</p>
          <p>06 71 02 52 99</p>
          <p className="text-navy font-bold">contact@primmocapital.fr</p>
        </div>
      </section>

    </div>
  </div>
);

export const Privacy: React.FC = () => (
  <div className="pt-32 pb-24 container mx-auto px-4 max-w-4xl">
    <h1 className="text-3xl font-bold text-navy mb-12 uppercase tracking-tight">POLITIQUE GÉNÉRALE DE PROTECTION DES DONNÉES À CARACTÈRE PERSONNEL</h1>
    
    <div className="space-y-10 text-sm text-lightGray leading-relaxed">
      
      {/* 1. PREAMBULE */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">1. PRÉAMBULE</h2>
        
        <div className="space-y-4 pl-4">
          <div>
            <h3 className="font-bold text-navy uppercase text-[11px] tracking-widest mb-2">1.1 OBJET DE LA POLITIQUE DE CONFIDENTIALITÉ</h3>
            <p>
              La présente Politique de Confidentialité a pour objet de préciser l’usage des données à caractère personnel collectées et traitées à partir du site Internet accessible à l’adresse <span className="font-bold">www.primmocapital.fr</span> (ci-après désigné par « le Site Internet »), mis à disposition des internautes (ci-après désignés par les « Utilisateurs ») par la société Primmo Capital (ci-après désignée par « la Société »).
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-navy uppercase text-[11px] tracking-widest mb-2">1.2 IDENTIFICATION DE L’ÉDITEUR</h3>
            <p>
              L’Utilisateur est informé que le Site Internet est édité par la société :<br />
              <span className="font-bold text-navy">Primmo Capital</span><br />
              SAS au capital de 1 000 €<br />
              Siège social : 12 Rue de Trévise, 75009, Paris<br />
              Numéro RCS : 941 812 935 R.C.S. Toulouse<br />
              Téléphone : 06 71 02 52 99
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-navy uppercase text-[11px] tracking-widest mb-2">1.3 DIRECTEUR DE LA PUBLICATION</h3>
            <p>Le directeur de la publication du Site Internet est <span className="font-bold text-navy">Monsieur Paul Gagnolet</span>, Gérant de l’entreprise.</p>
          </div>
        </div>
      </section>

      {/* 2. DEFINITIONS */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">2. DÉFINITIONS</h2>
        <ul className="list-disc pl-8 space-y-2">
          <li><span className="font-bold text-navy">Données Personnelles :</span> Désignent les données à caractère personnel définies à l’article 4 du Règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l’égard du traitement des données à caractère personnel et à la libre circulation de ces données (« RGPD »).</li>
          <li><span className="font-bold text-navy">Site Internet :</span> Désigne le site web édité par la Société, accessible à l’adresse www.primmocapital.fr.</li>
          <li><span className="font-bold text-navy">Traitement :</span> Désigne toute opération ou ensemble d’opérations appliquées à des Données Personnelles.</li>
          <li><span className="font-bold text-navy">Utilisateur :</span> Toute personne physique qui accède au Site Internet dans le cadre d’un usage strictement privé.</li>
        </ul>
      </section>

      {/* 3. TRAITEMENT ET DONNÉES */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">3. TRAITEMENT ET DONNÉES À CARACTÈRE PERSONNEL</h2>
        
        <div className="space-y-6 pl-4">
          <div className="bg-beige/20 p-6 rounded-lg border-l-4 border-navy">
            <h3 className="font-bold text-navy mb-2">3.1 Responsable du traitement</h3>
            <p>Le responsable du traitement des Données de l’Utilisateur est <span className="font-bold uppercase">Primmo Capital</span>.</p>
          </div>

          <div>
            <h3 className="font-bold text-navy mb-2">3.2 Nature des données collectées</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 list-inside list-square text-navy/80 font-medium">
              <li>• Nom et prénom</li>
              <li>• Adresse postale</li>
              <li>• Adresse e-mail</li>
              <li>• Numéro de téléphone</li>
              <li>• Adresse IP</li>
              <li>• Informations de navigation</li>
              <li>• Informations de géolocalisation</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-navy mb-2">3.3 Fondement légal du traitement</h3>
            <p className="mb-2">Les traitements de Données reposent sur :</p>
            <ul className="list-decimal pl-6 space-y-1">
              <li>L’exécution des services demandés par l’Utilisateur.</li>
              <li>L’intérêt légitime de la Société pour améliorer ses services.</li>
              <li>Le respect d’obligations légales.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-navy mb-2">3.4 Finalités du traitement</h3>
            <p className="mb-2">Les Données sont utilisées pour :</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Fournir et personnaliser les services de la Société.</li>
              <li>Communiquer avec les Utilisateurs.</li>
              <li>Améliorer l’expérience utilisateur et optimiser le Site Internet.</li>
              <li>Réaliser des analyses et statistiques.</li>
              <li>Effectuer des actions marketing et publicitaires.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-navy mb-2">3.5 Destinataires des données</h3>
            <p className="mb-2">Les Données peuvent être transmises aux :</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Partenaires immobiliers.</li>
              <li>Prestataires de services techniques.</li>
              <li>Autorités administratives ou judiciaires lorsque requis par la loi.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-navy mb-2">3.6 Durée de conservation des données</h3>
            <p>Les données personnelles sont conservées jusqu’à <span className="font-bold">3 ans</span> après le dernier contact avec la Société.</p>
          </div>

          <div>
            <h3 className="font-bold text-navy mb-2">3.7 Droits de l’Utilisateur</h3>
            <p className="mb-4">L’Utilisateur peut exercer ses droits d’accès, rectification, suppression et portabilité des données par :</p>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 bg-white border border-beige p-4 rounded shadow-sm">
                <span className="block font-bold text-navy text-[10px] uppercase tracking-widest mb-1">Email</span>
                <span className="font-bold">contact@primmocapital.fr</span>
              </div>
              <div className="flex-1 bg-white border border-beige p-4 rounded shadow-sm">
                <span className="block font-bold text-navy text-[10px] uppercase tracking-widest mb-1">Courrier</span>
                <span className="font-bold">Primmo Capital, 12 Rue de Trévise, 75009, Paris</span>
              </div>
            </div>
            <p className="mt-4 italic">
              L’Utilisateur peut adresser une réclamation à la CNIL : 3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.
            </p>
          </div>
        </div>
      </section>

      {/* 4. SÉCURITÉ */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">4. SÉCURITÉ DES DONNÉES</h2>
        <p>Primmo Capital met en œuvre des mesures de sécurité conformes aux standards pour protéger les données contre tout accès non autorisé.</p>
      </section>

      {/* 5. DIFFÉRENDS */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">5. RÉGLEMENT DES DIFFÉRENDS</h2>
        <p>En cas de litige sur le traitement des données, l’Utilisateur peut contacter la Société aux coordonnées mentionnées ci-dessus.</p>
      </section>

      {/* 6. NEWSLETTER */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">6. NEWSLETTER ET ALERTES</h2>
        <p>L’Utilisateur peut recevoir des communications de Primmo Capital et peut se désinscrire à tout moment via les liens prévus à tout moment.</p>
      </section>

      {/* 7. COOKIES */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-navy border-b border-beige pb-2">7. COOKIES</h2>
        
        <div className="space-y-6 pl-4">
          <div>
            <h3 className="font-bold text-navy mb-2">7.1 Utilisation des cookies</h3>
            <p className="mb-2">Primmo Capital utilise des cookies pour :</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Améliorer l’expérience utilisateur.</li>
              <li>Analyser le trafic sur le Site Internet.</li>
              <li>Proposer des publicités ciblées.</li>
            </ul>
            <p className="mt-2">L’Utilisateur peut gérer ses préférences de cookies via les paramètres de son navigateur.</p>
          </div>

          <div>
            <h3 className="font-bold text-navy mb-2">7.2 Types de cookies utilisés</h3>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <span className="w-2 h-2 bg-navy rounded-full mt-1.5 shrink-0"></span>
                <div>
                  <span className="font-bold text-navy">Cookies fonctionnels :</span>
                  <span className="text-lightGray ml-2">Google Tag Manager, OpenStreetMap, Livechat, etc.</span>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="w-2 h-2 bg-navy rounded-full mt-1.5 shrink-0"></span>
                <div>
                  <span className="font-bold text-navy">Cookies de publicité ciblée :</span>
                  <span className="text-lightGray ml-2">Google Ads, Bing, Criteo, etc.</span>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="w-2 h-2 bg-navy rounded-full mt-1.5 shrink-0"></span>
                <div>
                  <span className="font-bold text-navy">Cookies de mesure d’audience :</span>
                  <span className="text-lightGray ml-2">Google Analytics, Hotjar, etc.</span>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="w-2 h-2 bg-navy rounded-full mt-1.5 shrink-0"></span>
                <div>
                  <span className="font-bold text-navy">Cookies tiers :</span>
                  <span className="text-lightGray ml-2">Facebook, Twitter, Youtube, etc.</span>
                </div>
              </li>
            </ul>
            <p className="mt-6 italic border-t border-beige pt-4">
              L’Utilisateur peut désactiver les cookies via son navigateur ou les réglages publicitaires des différents services.
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
);
