import hero from '../assets/hero.jpg'
import photo1 from '../assets/photo1.jpg'
import photo3 from '../assets/little-lemon.png'



const Chicago = () => {
    return (
        <>
            <section className="about">
                <div className="container">
                    <div className="about-img-wrapper">
                        <img src={photo1} alt="img chicago" className='about-img' />
                    </div>

                    <div className="about-text">
                        <h1>Little Lemon</h1>
                        <h2>Chicago</h2>
                        <p>Historia de Little Lemon Chicago:
                            Somos un Restaurante mediterraneo fundado en 1880
                            buscamos compartir nuestro amor por los detalles y
                            la cocina tradicional. Te esperamos en nuestro Local!
                        </p>
                    </div>
                </div>
            </section>

            <section className='story'>

                <h2>Our story</h2>
                <div className='container'>
                    <div className='story-text'>
                        <p>Little Lemon was born from a simple passion: bringing people together through good food.
                            Inspired by Mediterranean cuisine, we believe that every meal should be an experience worth sharing. Our kitchen combines fresh ingredients, traditional flavors, and a modern touch to create dishes that celebrate the joy of cooking.</p>
                    </div>

                    <div className='story-img-wrapper'>
                        <img src={photo1} alt="img story" className='story-img' />
                    </div>
                </div>

                <div className='container'>
                    <div className='story-img-wrapper'>
                        <img src={photo1} alt="img story" className='story-img' />
                    </div>

                    <div className='story-text'>
                        <p>At Little Lemon, food is more than just what we serve. It is about sharing moments, creating memories, and making everyone feel at home. Our team puts dedication and care into every dish, welcoming our guests with genuine hospitality. Whether you are joining us for a casual lunch or a special occasion, we want every visit to feel unforgettable.</p>
                    </div>
                </div>

                <div className='container  story-img-final'>
                    <img src={photo3} alt="img final" className='story-img3' />
                </div>
            </section>
        </>
    )
};

export default Chicago;