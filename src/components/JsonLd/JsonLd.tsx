import { education, location, person, seo, siteUrl, skillGroups } from '@/content/site';

const JsonLd = () => {
  const skills = skillGroups.flatMap(group => group.items);

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: person.name,
        alternateName: [...person.alternateNames],
        description: seo.description,
        inLanguage: 'en',
        publisher: { '@id': `${siteUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: person.name,
        givenName: person.firstName,
        familyName: person.lastName,
        alternateName: [...person.alternateNames],
        url: siteUrl,
        image: `${siteUrl}${person.photo}`,
        email: person.email,
        jobTitle: person.role,
        description: seo.description,
        knowsLanguage: ['Russian', 'Serbian', 'English', 'German'],
        knowsAbout: skills,
        address: {
          '@type': 'PostalAddress',
          addressLocality: person.city,
          addressCountry: 'AT',
        },
        homeLocation: {
          '@type': 'Place',
          name: location,
        },
        affiliation: education
          .filter(item => item.status === 'Studying')
          .map(item => ({
            '@type': 'EducationalOrganization',
            name: item.school,
            description: item.program,
          })),
        alumniOf: education
          .filter(item => item.status === 'Graduated')
          .map(item => ({
            '@type': 'EducationalOrganization',
            name: item.school,
            description: `${item.program}. ${item.status}`,
          })),
        sameAs: [person.githubUrl, person.linkedinUrl, person.twitterUrl, person.telegramUrl],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#profile`,
        url: siteUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: 'en',
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#person` },
        mainEntity: { '@id': `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
};

export default JsonLd;
