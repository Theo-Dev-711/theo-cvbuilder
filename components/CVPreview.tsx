import { Education, Experience, Hobby, Language, PersonalDetails, Skill } from '@/type';
import { BriefcaseBusiness, GraduationCap, Mail, MapPinCheckInside, Phone, Star } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

type Props = {
  personalDetails: PersonalDetails;
  file: File | null;
  theme: string;
  experiences: Experience[];
  educations: Education[];
  languages: Language[];
  skills: Skill[];
  hobbies: Hobby[];
  download?: boolean;
  ref?: React.Ref<HTMLDivElement>
};

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
  return date.toLocaleDateString('fr-FR', options);
}

const getStarRating = (proficiency: string) => {
  const maxStars = 5
  let filledStars = 0;
  switch (proficiency) {
    case 'Debutant':
      filledStars = 1
      break;
    case 'Intermediaire':
      filledStars = 3
      break;
    case 'Avancé':
      filledStars = 5
      break;
    default:
      filledStars = 0
  }
  return (
    <>
      {Array.from({ length: filledStars }, (_, index) => (
        <Star key={index} className={`text-primary`} />
      ))}
      {Array.from({ length: maxStars - filledStars }, (_, index) => (
        <Star key={index + filledStars} className='text-gray-300' />
      ))}

    </>
  )

}

const CVPreview: React.FC<Props> = ({ personalDetails, file, theme, experiences, educations, languages, skills, hobbies, download, ref }) => {
  return (
    <div ref={ref} className={`flex p-16 w-[950px] h-[1350px] shadow-lg ${download? 'mb-10' : ''}`} data-theme={theme}>
      {/* Partie gauche (photo + contact) */}
      <div className="flex flex-col w-1/3">
        <div className="h-80 rounded-full border-8 overflow-hidden border-primary">
          {file && (
            <Image
              src={URL.createObjectURL(file)}
              width={300}
              height={300}
              onLoadingComplete={() => {
                if (typeof file !== 'string') {
                  URL.revokeObjectURL(URL.createObjectURL(file));
                }
              }}
              alt="Picture of the author"
              className="w-full h-full rounded-lg object-cover"
            />
          )}
        </div>

        <div className="mt-4 flex-col w-full">
          <div>
            <h1 className="uppercase font-bold my-2">Contact</h1>
            <ul className="space-y-2">
              <li className="flex">
                <div className="break-all text-small relative">
                  <div className="ml-8">{personalDetails.email}</div>
                  {personalDetails.email && (
                    <div className="absolute top-0">
                      <Mail className="w-5 text-primary" />
                    </div>
                  )}
                </div>
              </li>
              <li className="flex">
                <div className="break-all text-small relative">
                  <div className="ml-8">{personalDetails.phone}</div>
                  {personalDetails.phone && (
                    <div className="absolute top-0">
                      <Phone className="w-5 text-primary" />
                    </div>
                  )}
                </div>
              </li>
              <li className="flex">
                <div className="break-all text-small relative">
                  <div className="ml-8">{personalDetails.address}</div>
                  {personalDetails.address && (
                    <div className="absolute top-0">
                      <MapPinCheckInside className="w-5 text-primary" />
                    </div>
                  )}
                </div>
              </li>
            </ul>
          </div>
          {/* Hobbies Form */}
          <div className='mt-6'>
            <h1
              className="uppercase font-bold my-2">
              Competences
            </h1>
            <div className='flex flex-wrap gap-2'>
              {skills.map((skill, index) => (
                <p key={index} className='badge badge-primary uppercase'>
                  {skill.name}
                </p>
              ))}
            </div>
          </div>
          {/* language preview */}
          <div className='mt-6'>
            <h1
              className="uppercase font-bold my-2">
              Langues
            </h1>
            <div className='flex flex-col space-y-2'>
              {languages.map((lang, index) => (
                <div key={index}>
                  <span className='capitalize font-semibold'>
                    {lang.language}
                  </span>
                  <div className='flex mt-2 '>
                    {getStarRating(lang.proficiency)}
                  </div>


                </div>
              ))}
            </div>
          </div>
          {/*  Hobby Form*/}
          <div className='mt-6'>
            <h1
              className="uppercase font-bold my-2">
              Hobby
            </h1>
            <div className='flex flex-col gap-2'>
              {hobbies.map((hobby, index) => (
                <p key={index} className='uppercase'>
                  {hobby.name}
                </p>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Partie droite (infos + expériences + formations) */}
      <div className="w-2/3 ml-8">
        <div className="w-full flex flex-col space-y-4">
          <h1 className="uppercase text-2xl font-bold">{personalDetails.fullName}</h1>
          <h1 className="uppercase text-5xl text-primary font-bold">{personalDetails.postSeeking}</h1>
          <h1 className="w-full break-all">{personalDetails.description}</h1>
        </div>

        <section className="w-full h-fit p-5">
          {/* Expériences */}
          <div>
            <h1 className="uppercase font-bold mb-2">Expériences</h1>
            <ul className="steps steps-vertical space-y-3">
              {experiences.map((exp, index) => (
                <li key={index} className="step step-primary">
                  <div className="text-left">
                    <h2 className="text-md flex uppercase font-bold">
                      <BriefcaseBusiness className="w-5" />
                      <span className="ml-2">{exp.jobTitle}</span>
                    </h2>
                    <div className="text-smallall my-2">
                      <span className="badge badge-primary">{exp.companyName}</span>
                      <span className="italic ml-2">
                        {formatDate(exp.startDate)} au {formatDate(exp.endDate)}
                      </span>
                    </div>
                    <p className="text-small">{exp.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Formations */}
          <div className="mt-6">
            <h1 className="uppercase font-bold mb-2">Formations</h1>
            <ul className="steps steps-vertical space-y-3">
              {educations.map((edu, index) => (
                <li key={index} className="step step-primary">
                  <div className="text-left">
                    <h2 className="text-md flex uppercase font-bold">
                      <GraduationCap className="w-5" />
                      <span className="ml-2">{edu.degree}</span>
                    </h2>
                    <div className="text-small my-2">
                      <span className="badge badge-primary">{edu.school}</span>
                      <span className="italic ml-2">
                        {formatDate(edu.startDate)} au {formatDate(edu.endDate)}
                      </span>
                    </div>
                    <p className="text-small">{edu.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CVPreview;
