import { Hobby } from '@/type'
import { Plus } from 'lucide-react';
import React, { useState } from 'react'

type Props ={
    hobbies : Hobby[],
    setHobbies: (hobbies: Hobby[]) => void;
}


const HobbyForm: React.FC<Props> = ({ hobbies, setHobbies })=> {
    const [NewHobby, setNewHobby] = useState<Hobby>(
            {
                name: ''
            }
        )
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, fied: keyof Hobby) => {
            setNewHobby({ ...NewHobby, [fied]: e.target.value })
            }
    const handleAddHobby = () =>{
        setHobbies([...hobbies, NewHobby])
        setNewHobby({
            name: ''
    
        })
    }
  return (
    <div>
          <div className='mt-4 flex flex-col'>
              <input
                  type='text'
                  placeholder="Hobby"
                  value={NewHobby.name}
                  onChange={(e) => handleChange(e, 'name')}
                  className='input input-bordered w-full'
              />

              <button
                  onClick={handleAddHobby}
                  className='btn btn-primary mt-4 w-fit'>

                  Ajouter
                  <Plus className='w-4' />
              </button>
          </div>
      
    </div>
  )
}

export default HobbyForm
