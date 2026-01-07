import React from "react";
import "./Foot.css";
import art1 from "./assets/art1.png";
import art2 from "./assets/art2.png";
import art3 from "./assets/art3.png";
import "./Article.css";
const articlesData = [
  {
    img: art1,
    title: "Disease detection, check up in the laboratory",
    desc: "In this case, the role of the health laboratory is very important to do a disease detection..."
  },
  {
    img: art2,
    title: "Herbal medicines that are safe for consumption",
    desc: "Herbal medicine is very widely used at this time because of its very good for your health.."
  },
  {
    img: art3,
    title: "Natural care for healthy facial skin",
    desc: "A healthy lifestyle should start from now and also for your skin health. There are some.."
  }
];
const Article = () => {
  return (
    <>
      <h3 className="article-title">Check out our latest article</h3>

      <div className="articles">
        {articlesData.map((item, index) => (
          <div className="article-card" key={index}>
            <img src={item.img} alt="" />
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
            <span className="read-more">Read more →</span>
          </div>
        ))}
      </div>

      <button className="view-all">View all</button>
    </>
  );
};

export default Article;
