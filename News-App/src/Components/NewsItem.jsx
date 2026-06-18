import image from "../assets/NEWS.png";

const NewsItem = ({ title, description, src, url }) => {
  return (
    <div className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3" style={{ maxWidth: "345px" }}>

      <img src={src ? src : image} style={{ height: "200px", width: "325px", objectFit: "cover" }} className="card-img-top" alt={title} />
      
      <div className="card-body">
        <h5 className="card-title">{title ? title.slice(0, 50) : "No title available"}</h5>
        <p className="card-text">{description ? description.slice(0, 90) : "Default description if none available."}</p>
        <a href={url} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
          Read more ...
        </a>
      </div>
    </div>
  );
};

export default NewsItem;
