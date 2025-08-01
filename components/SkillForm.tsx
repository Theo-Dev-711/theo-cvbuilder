import { Skill } from '@/type'
import { Plus } from 'lucide-react';
import React, { useState } from 'react'

type Props ={
    skills : Skill[],
    setSkill: (skills: Skill[]) => void;
}


const SkillForm : React.FC<Props> = ({skills, setSkill}) => {

    const [NewSkill, setNewSkill] = useState<Skill>(
        {
            name: ''
        }
    )

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, fied: keyof Skill) => {
        setNewSkill({ ...NewSkill, [fied]: e.target.value })
        }
const handleAddSkill = () =>{
    setSkill([...skills, NewSkill])
    setNewSkill({
        name: ''

    })
}
  return (
    <div className='mt-4 flex flex-col'>
          <input
              type='text'
              placeholder="Langue"
              value={NewSkill.name}
              onChange={(e) => handleChange(e, 'name')}
              className='input input-bordered w-full'
          />

          <button
              onClick={handleAddSkill}
              className='btn btn-primary mt-4 w-fit'>

              Ajouter
              <Plus className='w-4' />
          </button>
    </div>
  )
}

export default SkillForm
