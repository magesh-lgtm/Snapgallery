import ImageCard from "./imageCard";

function ImageGallery(props) {

    return (

        <div className="image-gallery">

            {props.images.map(function(image) {

                return (

                    <ImageCard
                        key={image.id}
                        imageUrl={image.imageUrl}
                        title={image.title}
                        description={image.description}
                    />

                );

            })}

        </div>

    );

}

export default ImageGallery;