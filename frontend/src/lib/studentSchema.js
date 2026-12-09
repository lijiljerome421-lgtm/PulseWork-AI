import {z} from 'zod'

const clean=(text)=>text.replace(/[<>]/g, '');

//z.obj kodutha oronninum seperate aayittu z. kodukkanda avshymilla

const studentSchema=z.object({
    name: z.string().min(2,"Name must be at least 2 characters long")
    .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces")
    .transform(clean),

    email: z.string().email("Enter valid email"),

    age: z.coerce.number().min(18,"Age must be at least 18")
    .max(60,"Age must be less than or equal to 60").int()
    .optional(),

    course: z.enum(['CSE', 'IT', 'CSBS', 'EEE'],
         {message: "Select a valid course"})
})

export default studentSchema