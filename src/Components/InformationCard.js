import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function InformationCard(props) {
  return (
    <div className="info-cards">
      <span className="info-card-icon">
        <FontAwesomeIcon className="info-fa-icon" icon={props.icon} />
      </span>
      <p className="info-card-title">{props.title}</p>
      <p className="info-card-description">{props.description}</p>
      {props.to && (
        <Link to={props.to} className="info-card-cta" aria-label={`Chi tiết ${props.title}`}>
          <FontAwesomeIcon icon={faChevronRight} className="info-cta-icon" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default InformationCard;
