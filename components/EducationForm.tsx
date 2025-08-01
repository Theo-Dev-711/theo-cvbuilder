import { Education } from '@/type'
import { Plus } from 'lucide-react'
import React, { useState } from 'react'

type Props = {
    educations: Education[]
    setEducations: (education: Education[]) => void
}

const EducationForm: React.FC<Props> = ({ educations, setEducations }) => {
    const [NewEducation, setNewEducation] = useState<Education>(
        {

            school: "",
            degree: "",
            description: "",
            startDate: "",
            endDate: "",
        }
    )
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, fied: keyof Education) => {
        setNewEducation({ ...NewEducation, [fied]: e.target.value })
    }

    const handleAddExperience = () => {
        setEducations([...educations, NewEducation])
        setNewEducation({
            school: "",
            degree: "",
            description: "",
            startDate: "",
            endDate: "",
        })
    }
    return (
        <div>
            <div className='flex flex-col gap-4'>
                <div className='flex justify-between'>
                    <input
                        type='text'
                        placeholder="Nom De L'ecole"
                        value={NewEducation.school}
                        onChange={(e) => handleChange(e, 'school')}
                        className='input input-bordered w-full'
                    />
                    <input
                        type='text'
                        placeholder="Diplome"
                        value={NewEducation.degree}
                        onChange={(e) => handleChange(e, 'degree')}
                        className='input input-bordered w-full ml-4'
                    />

                </div>
                <div className='flex justify-between'>
                    <input
                        type='text'
                        onFocus={(e) => e.target.type = "date"}
                        onBlur={(e) => {
                            if (!e.target.value) {
                                e.target.type = "text"
                            }
                        }}
                        placeholder='Date de Debut'
                        value={NewEducation.startDate}
                        onChange={(e) => handleChange(e, 'startDate')}
                        className='input input-bordered w-full'
                    />
                    <input
                        type='text'
                        onFocus={(e) => e.target.type = "date"}
                        onBlur={(e) => {
                            if (!e.target.value) {
                                e.target.type = "text"
                            }
                        }}
                        placeholder='Date de Fin'
                        value={NewEducation.endDate}
                        onChange={(e) => handleChange(e, 'endDate')}
                        className='input input-bordered w-full ml-4'
                    />

                </div>
                <textarea

                    placeholder='Description'
                    value={NewEducation.description}
                    onChange={(e) => handleChange(e, 'description')}
                    className='input input-bordered w-full'
                ></textarea>
            </div>
            <button
                onClick={handleAddExperience}
                className='btn btn-primary mt-4'>

                Ajouter
                <Plus className='w-4' />
            </button>
        </div>
    )
}

export default EducationForm
