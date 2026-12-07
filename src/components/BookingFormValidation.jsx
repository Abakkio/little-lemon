import * as Yup from 'yup';

const bookingFormSchema = Yup.object({
        date: Yup.string().required('Selecciona una fecha'),
        time: Yup.string().required('Selecciona un horario'),
        guests: Yup.number()
            .min(1, 'Minimo 1 persona').max(10, 'Maximo 10 personas')
            .required('Indica la cantidad de personas'),
        name: Yup.string().required('El nombre es obligatorio'),
        lastname: Yup.string().required('El apellido es obligatorio'),
        email: Yup.string().email('ingresa un email valido').required('el email es obligatorio'),
        tel: Yup.string()
            .matches(/^[0-9+\s()-]+$/, 'El telefono contiene caracteres invalidos')
            .required('telefono es obligatorio'),
    });

export default bookingFormSchema;