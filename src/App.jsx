import images from "./data/images";

import ImageGallery from "./components/ImageGallery";

import "./App.css";

function App() {

    return (

        <>

            <nav className="navbar">

                <h2>SnapGallery.</h2>

                <p>Explore the World Through Pictures</p>

            </nav>


            <section className="hero">

                <h1>Discover Beautiful Moments</h1>

                <p>
                    Explore a collection of beautiful photographs
                    from around the world.
                </p>

            </section>


            <section className="gallery-section">

                <h2>Our Image Collection</h2>

                <p className="section-description">
                    A collection of beautiful images for you to explore.
                </p>

                <ImageGallery images={images} />

            </section>


            <footer className="footer">

                <p>© 2026 SnapGallery. All Rights Reserved.</p>

            </footer>

        </>

    );

}

export default App;