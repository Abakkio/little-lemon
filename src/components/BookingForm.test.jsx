import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";
import bookingFormSchema from "./BookingFormValidation";

const camposObligatorios = [
    'Nombre',
    'Apellido',
    'Email',
    'Telefono',
    'Fecha',
    'Horario',
    'Personas',
    'Ocasion'
];

const tiposDeInput = [
    ['Fecha', 'date'],
    ['Nombre', 'text'],
    ['Apellido', 'text'],
    ['Email', 'email'],
    ['Telefono', 'tel'],
    ['Personas', 'number']
];

const datosValidos = {
    date: '2026-12-05',
    time: '17:00',
    guests: 2,
    name: 'Matias',
    lastname: 'Perez',
    email: 'matias@gmail.com',
    tel: '+54 9 3462-123456'
}

const casosInvalidos = [
    ['email incorrecto', { email: 'matias' }],
    ['telefono con letras', {  tel: '3462ABC' }],
    ['menos de una persona', { guests: 0 }],
    ['mas de diez personas', { guests: 11 }],
    ['nombre vacio', { name: '' }],
    ['apellido vacio', { lastname: '' }],
    ['fecha vacia', {  date: '' }],
    ['horario vacio', {time: '' }]
];

test('muestra el titulo Tu reserva', () => {
    render(
        <BookingForm
            availableTimes={['17:00']}
            dispatch={() => {}}
            />
        );

    const titulo = screen.getByText('Tu reserva');
    expect(titulo).toBeInTheDocument();
});

test.each(camposObligatorios)(
    'el campo %s es obligatorio',
    (etiqueta) => {
        render(
            <BookingForm
                availableTimes={['17:00']}
                dispatch={() => {}}
            />
        );

        const campo = screen.getByLabelText(etiqueta);
        expect(campo).toBeRequired();
    }
);

test.each(tiposDeInput)(
    'el campo %s tiene type "%s"',
    (etiqueta, tipo) => {
        render(
            <BookingForm
                availableTimes={['17:00']}
                dispatch={() => {}}
            />
        );

        const campo = screen.getByLabelText(etiqueta);
        expect(campo).toHaveAttribute('type', tipo);
    }
);

test('Personas tiene limites de cantidad', () => {
    render(
        <BookingForm
            availableTimes={['17:00']}
            dispatch={() => {}}
        />
    );

    const personas = screen.getByLabelText('Personas');

    expect(personas).toHaveAttribute('min','1');
    expect(personas).toHaveAttribute('max', '10');
});

test('acepta datos validos', async () => {
    const resultado = await bookingFormSchema.isValid(datosValidos);

    expect(resultado).toBe(true);
});

test('rechaza datos invalidos', async () => {
    const datos = {
        ...datosValidos,
        email: 'matias'
    };

    const resultado = await bookingFormSchema.isValid(datos);

    expect(resultado).toBe(false);
});

test.each(casosInvalidos)(
    'rechaza datos %s',
    async (descripcion, cambios) => {
        const datos = {
            ...datosValidos,
            ...cambios
        };

        const resultado = await bookingFormSchema.isValid(datos);
        expect(resultado).toBe(false);
    }
);