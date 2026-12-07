import BookingForm from './BookingForm';
import restaurant from '../assets/restaurant.jpg'

const BookingPage = ({submitForm, availableTimes, dispatch}) => {
    return (
        <>
            <section className="reserve">
                <div className="container">
                    <div className="reserve-text">
                        <h2>Reserve a table</h2>
                        <p>Join us at Little Lemon and enjoy a memorable Mediterranean dining experience. Choose your preferred date, time, and party size, then complete your details to reserve your table. We look forward to welcoming you!</p>
                    </div>

                    <div className="reserve-img-wrapper">
                        <img src={restaurant} alt="" className='reserve-img' />
                    </div>
                </div>
            </section>

            <BookingForm  submitForm = {submitForm} availableTimes = {availableTimes} dispatch = {dispatch} />
        </>
    )
};

export default BookingPage;