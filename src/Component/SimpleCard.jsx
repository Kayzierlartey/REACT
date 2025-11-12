import React, { Component } from 'react';
import Image from './Image';
import Title from './title';
import Description from './Description';


class SimpleCard extends Component{
     render() {
    const { title, description, imageUrl } = this.props;

    return (
      <div className="simple-card">
        <Image url={imageUrl} />
        <div className="card-content">
          <Title text={title} />
          <Description text={description} />

        </div>
       
      </div>
    );
} 
}

export default SimpleCard;