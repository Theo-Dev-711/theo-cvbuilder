"use client"
import CVPreview from "@/components/CVPreview";
import EducationForm from "@/components/EducationForm";
import ExperienceForm from "@/components/ExperienceForm";
import HobbyForm from "@/components/HobbyForm";
import LanguageForm from "@/components/LanguageForm";
import PersonalDetailsForm from "@/components/PersonalDetailsForm";
import SkillForm from "@/components/SkillForm";
import { educationsPreset, experiencesPreset, hobbiesPreset, languagesPreset, personalDetailsPreset, skillsPreset } from "@/presets";
import { Education, Experience, Hobby, Language, PersonalDetails, Skill } from "@/type";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import confetti from "canvas-confetti"
import { Eye, RotateCw, Save } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
export default function Home() {
  const [personalDetails, setPersonalDetails] = useState<PersonalDetails>(personalDetailsPreset)
  const [file, setFile] = useState<File | null>(null)
  const [zoom, setZoom] = useState<number>(163)
  const [experiences, setExperience] = useState<Experience[]>(experiencesPreset)
  const [educations, setEducations] = useState<Education[]>(educationsPreset)
  const [languages, setLanguages] = useState<Language[]>(languagesPreset)
  const [skills, setSkills] = useState<Skill[]>(skillsPreset)
  const [hobbies, setHobbies] = useState<Hobby[]>(hobbiesPreset)

  const handleResetExperiences = () => setExperience([])
  const handleResetEducations = () => setEducations([])
  const handleResetLanguages = () => setLanguages([])
  const handleResetSkills = () => setSkills([])
  const handleResetHobbies = () => setHobbies([])
  const handleResetPersonalDetails = () => setPersonalDetails(
    {

      fullName: '',
      email: '',
      phone: '',
      address: '',
      photoUrl: '',
      description: '',
      postSeeking: '',
    }
  )
  const [theme, setTheme] = useState<string>('cupcake')
  const Themes = [

    "light",
    "dark",
    "cupcake",
    "bumblebee",
    "emerald",
    "corporate",
    "synthwave",
    "retro",
    "cyberpunk",
    "valentine",
    "halloween",
    "garden",
    "forest",
    "aqua",
    "lofi",
    "pastel",
    "fantasy",
    "wireframe",
    "black",
    "luxury",
    "dracula",
    "cmyk",
    "autumn",
    "business",
    "acid",
    "lemonade",
    "night",
    "coffee",
    "winter",
    "dim",
    "nord",
    "sunset",

  ]

  useEffect(() => {
    const defaultImageURL = '/user1.jpeg';
    fetch(defaultImageURL)
      .then((res) => res.blob())
      .then((blob) => {
        const defaultFile = new File([blob], "user1.jpeg", { type: blob.type });
        setFile(defaultFile);
      })
      .catch((error) => console.error("Erreur lors du chargement de l'image :", error));
  }, []);


  const cvPreviewRef = useRef(null)
  const handleDowloadPdf = async () =>{
    const element = cvPreviewRef.current
    if(element){
      try {
        const canvas = await html2canvas(element, {
          scale: 3,
          useCORS:true,
        })
        const imgData = canvas.toDataURL('image/png')
        const pdf = new jsPDF({
          orientation:"portrait",
          unit:'mm',
          format:'A4'
        })

        const pdfWidth = pdf.internal.pageSize.getWidth()
        const pdfHeight = (canvas.height * pdfWidth)/ canvas.width
        // pdf.addImage(imgData, 'PNG', 0, 0, 211, 298)
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight) 
        pdf.save(`Cv-${personalDetails.fullName}.pdf`)

        const modal = document.getElementById('my_modal_3') as HTMLDialogElement
        if(modal){
          modal.close()
        }

        confetti({
          particleCount: 100,
          spread: 70,
          origin: {y:0.6},
          zIndex:9999
        })
        
      } catch (error) {
        console.error('Erreur lors de la géneration du PDF :',error);
        
      }
    }
  }
  return (
    <div>
      <div className="hidden lg:block">

        <section className="flex items-center h-screen">
          {/* formulaire */}
          <div className="w-1/3 scrollable no-scrollbar h-full p-10 bg-base-200">
            <div className="mb-4 flex justify-between items-center">
              <h1 className="text-2xl font-bold italic ">CV<span className="text-primary">Builder</span></h1>

              <button className="btn btn-primary" onClick={() => (document.getElementById('my_modal_3') as HTMLDialogElement).showModal()}>
                Prévisualiser
                <Eye className="w-4" />
              </button>

            </div>
            <div className="flex flex-col gap-6 rounded-lg">
              {/*Profil  */}
              <div className="flex justify-between items-center">
                <h1 className="badge badge-primary badge-outline">Qui etes vous ?</h1>
                <button onClick={handleResetPersonalDetails} className="btn btn-primary btn-sm">
                  <RotateCw className="w-4" />
                </button>
              </div>
              <PersonalDetailsForm
                personalDetails={personalDetails}
                setPersonalDetails={setPersonalDetails}
                setFile={setFile}
              />
              {/* Experiences */}
              <div className="flex justify-between items-center">
                <h1 className="badge badge-primary badge-outline">Experiences</h1>
                <button onClick={handleResetExperiences} className="btn btn-primary btn-sm">
                  <RotateCw className="w-4" />
                </button>
              </div>
              <ExperienceForm
                experience={experiences}
                setExperiences={setExperience}
              />

              {/* Experiences */}
              <div className="flex justify-between items-center">
                <h1 className="badge badge-primary badge-outline">Educations</h1>
                <button
                  onClick={handleResetEducations}
                  className="btn btn-primary btn-sm">
                  <RotateCw className="w-4" />
                </button>
              </div>
              <EducationForm
                educations={educations}
                setEducations={setEducations}
              />

              {/* Languages */}
              <div className="flex justify-between items-center">
                <h1 className="badge badge-primary badge-outline">Langues</h1>
                <button
                  onClick={handleResetLanguages}
                  className="btn btn-primary btn-sm">
                  <RotateCw className="w-4" />
                </button>
              </div>
              <LanguageForm
                languages={languages}
                setLanguage={setLanguages}
              />
              {/* Skills And Hobbies */}
              <div className="flex justify-between w-full">
                {/* firstBox */}
                <div className="w-1/2">
                  <div className="flex justify-between items-center">
                    <h1 className="badge badge-primary badge-outline">
                      Competences
                    </h1>
                    <button
                      onClick={handleResetSkills}
                      className="btn btn-primary btn-sm">
                      <RotateCw className="w-4" />
                    </button>

                  </div>
                  <SkillForm
                    skills={skills}
                    setSkill={setSkills}
                  />
                </div>
                {/* SecondBox */}
                <div className="w-1/2 ml-4">
                  <div className="flex justify-between items-center">
                    <h1 className="badge badge-primary badge-outline">
                      Loisir
                    </h1>
                    <button
                      onClick={handleResetHobbies}
                      className="btn btn-primary btn-sm">
                      <RotateCw className="w-4" />
                    </button>

                  </div>
                  <HobbyForm
                    hobbies={hobbies}
                    setHobbies={setHobbies}
                  />
                </div>

              </div>


            </div>
          </div>

          {/* Cv en temps reel */}
          <div className="w-2/3 h-full bg-base-100 scrollable-preview bg-cover bg-center  " style={{ backgroundImage: "url('/file.svg')" }}>
            <div className="flex justify-center items-center relative">
              <div className="flex items-center justify-center fixed z-[9999] top-5 right-5 ">
                <input type="range"
                  min={50}
                  max={200}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  value={zoom}
                  className="range range-xs range-primary" />
                <p className="ml-5 text-sm text-primary">{zoom}%</p>

              </div>

              <select className="select  select-bordered z-[9999] fixed  select-sm top-12 right-5" value={theme} onChange={(e) => setTheme(e.target.value)}>
                {Themes.map((themeName) => (
                  <option key={themeName} value={themeName}>
                    {themeName}

                  </option>
                ))}

              </select>
              <div className="flex justify-center items-center"
                style={{
                  transform: `scale(${zoom / 200})`
                }}
              >
                <CVPreview
                  personalDetails={personalDetails}
                  file={file}
                  theme={theme}
                  experiences={experiences}
                  educations={educations}
                  languages={languages}
                  skills={skills}
                  hobbies={hobbies}
                />
              </div>

            </div>
          </div>
        </section>
        {/* Open the modal using document.getElementById('ID').showModal() method */}

        <dialog id="my_modal_3" className="modal">
          <div className="modal-box w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
            </form>
            <div className="mt-5">
              <div className="flex justify-end mb-5">
                <button onClick={handleDowloadPdf} className="btn btn-primary">
                  Télécharger
                  <Save className="w-4"/>
                </button>

              </div>
              <div className="w-full max-w-full overflow-auto">
                <div className="w-full max-w-full flex justify-center items-">
                  <CVPreview
                    personalDetails={personalDetails}
                    file={file}
                    theme={theme}
                    experiences={experiences}
                    educations={educations}
                    languages={languages}
                    skills={skills}
                    hobbies={hobbies}
                    download={true}
                    ref={cvPreviewRef}
                  />
                </div>
              </div>
          
            </div>


          </div>
        </dialog>
      </div>
      {/* Not Found for a mobile Phone */}
      <div className="lg:hidden">
        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content text-center">
            <div className="max-w-md">
              <h1 className="text-3xl font-bold">Desolé, le CV Builder est uniquement accessible sur ordinateur.</h1>
              <Image
                src="/sad-sorry.gif"
                width={500}
                height={500}
                alt="Picture of the author"
                className="mx-auto my-6"
                unoptimized
              />
              <p className="py-6">
                Pour creer Votre CV, veuillez utiliser un ordinareur. Nous vous remercions de votre comprehension
              </p>
              <button className="btn btn-primary">Get Started</button>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
}
