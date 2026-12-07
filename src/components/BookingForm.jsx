import { useState } from "react";
import {useFormik} from 'formik';
import bookingFormSchema from "./BookingFormValidation";

const BookingForm = ({submitForm ,availableTimes, dispatch}) => {



    const miForm = useFormik({
            initialValues: {
                name: '',
                lastname: '',
                email: '',
                tel: '',
                date: '',
                time: '17:00',
                guests: 1,
                occasion: 'birthday',
            },

            validateOnMount: true,

            validationSchema: bookingFormSchema,

            onSubmit: (values) => {
                submitForm(values);
            },
        });

    console.log('Errores:', miForm.errors);
    console.log('Formulario válido:', miForm.isValid);

    const showError = (field) => {
        return miForm.touched[field] && miForm.errors[field];
    };

    const handleDateChange = (e) => {
        miForm.handleChange(e);
        dispatch({
            type: 'update_times',
            date: e.target.value
        });
    };

    /*const handleSubmit = (e) => {
        e.preventDefault();
        submitForm({date, time, guests, occasion, name, lastname, email, tel});
    }*/

    return(
        <section className='reserve-form'>
                <div className='container'>

                    <form onSubmit={miForm.handleSubmit}>
                        <fieldset>
                            <legend>Tu reserva</legend>

                            <div className='field'>
                                <label htmlFor='date'>Fecha</label>
                                <input  type='date'
                                        required
                                        value={miForm.values.date}
                                        onChange={handleDateChange}
                                        onBlur={miForm.handleBlur}
                                        id='date'
                                        name='date' />
                                    <p className={`error-message ${showError('date') ? 'visible' : ''}`}>
                                        {showError('date') || ''}
                                    </p>
                            </div>

                            <div className='field'>
                                <label htmlFor='time'>Horario</label>
                                <select value={miForm.values.time}
                                        onChange={miForm.handleChange}
                                        onBlur={miForm.handleBlur}
                                        required
                                        id='time'
                                        name='time'>
                                    {availableTimes.map((hora) => (
                                        <option key={hora} value={hora}>{hora}</option>
                                    ))}
                                </select>
                            </div>

                            <div className='field'>
                                <label htmlFor='guests'>Personas</label>
                                <input  type="number"
                                        required
                                        min={1} max={10}
                                        value={miForm.values.guests}
                                        onChange={miForm.handleChange}
                                        onBlur={miForm.handleBlur}
                                        id='guests'
                                        name='guests' />

                                <p className={`error-message ${showError('guests') ? 'visible' : ''}`}>
                                        {showError('guests') || ''}
                                </p>
                            </div>

                            <div className='field'>
                                <label htmlFor='occasion'>Ocasion</label>
                                <select value={miForm.values.occasion}
                                        onChange={miForm.handleChange}
                                        required
                                        name='occasion'
                                        id='occasion'>
                                    <option value="birthday">Birthday</option>
                                    <option value="anniversary">Anniversary</option>
                                    <option value="business">Business</option>
                                    <option value="engagement">Engagement</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </fieldset>

                        <fieldset>
                            <legend>Tus datos</legend>

                            <div className='field'>
                                <label htmlFor="name">Nombre</label>
                                <input  type="text"
                                        required
                                        value={miForm.values.name}
                                        onChange={miForm.handleChange}
                                        onBlur={miForm.handleBlur}
                                        id='name'
                                        name='name'/>

                                <p className={`error-message ${showError('name') ? 'visible' : ''}`}>
                                    {showError('name') || ''}</p>
                            </div>

                            <div className='field'>
                                <label htmlFor="lastname">Apellido</label>
                                <input  type="text"
                                        required
                                        value={miForm.values.lastname}
                                        onChange={miForm.handleChange}
                                        onBlur={miForm.handleBlur}
                                        id='lastname'
                                        name='lastname' />

                                <p className={`error-message ${showError('lastname') ? 'visible' : ''}`}>
                                    {showError('lastname') || ''}</p>
                            </div>

                            <div className='field'>
                                <label htmlFor="email">Email</label>
                                <input  type="email"
                                        required
                                        value={miForm.values.email}
                                        onChange={miForm.handleChange}
                                        onBlur={miForm.handleBlur}
                                        id="email"
                                        name='email' />

                                <p className={`error-message ${showError('email') ? 'visible' : ''}`}>
                                    {showError('email') || ''}</p>
                            </div>

                            <div className='field'>
                                <label htmlFor="tel">Telefono</label>
                                <input  type="tel"
                                        required
                                        value={miForm.values.tel}
                                        onChange={miForm.handleChange}
                                        onBlur={miForm.handleBlur}
                                        id='tel'
                                        name='tel' />

                                <p className={`error-message ${showError('tel') ? 'visible' : ''}`}>
                                   {showError('tel') || ''} </p>
                            </div>
                        </fieldset>

                        <button type='submit' className='button-primary'>Reservar</button>
                    </form>
               </div>
            </section>
    )
};

export default BookingForm;