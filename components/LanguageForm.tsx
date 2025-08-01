import { Language } from '@/type'
import { Plus } from 'lucide-react';
import React, { useState } from 'react'

type Props = {
    languages: Language[];
    setLanguage: (language: Language[]) => void
}

const LanguageForm: React.FC<Props> = ({ languages, setLanguage }) => {
    const [NewLanguage, setNewLanguage] = useState<Language>(
        {
            language: "",
            proficiency: ""
        }
    )
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, fied: keyof Language) => {
        setNewLanguage({ ...NewLanguage, [fied]: e.target.value })
    }

    const handleAddLanguage = () => {
        setLanguage([...languages, NewLanguage])
        setNewLanguage({
            language: "",
            proficiency: ""
        })
    }
    return (
        <div className='space-y-4'>
            <input
                type='text'
                placeholder="Langue"
                value={NewLanguage.language}
                onChange={(e) => handleChange(e, 'language')}
                className='input input-bordered w-full'
            />
            <select
                value={NewLanguage.proficiency}
                onChange={(e) => handleChange(e, "proficiency")}
                className='input input-bordered w-full'
            >
                <option value="" >Sélectionner la maitrise</option>
                <option value="Debutant" >Debutant</option>
                <option value="Intermediaire" >Intermediaire</option>
                <option value="Avancé" >Avancé</option>

            </select>
            <button
                onClick={handleAddLanguage}
                className='btn btn-primary mt-4'>

                Ajouter
                <Plus className='w-4' />
            </button>

        </div>
    )
}

export default LanguageForm
