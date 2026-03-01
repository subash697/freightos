import React, { memo } from "react";
import { Card, Tag } from "antd";

const statusColorMap = {
  Alive: "green",
  Dead: "red",
  unknown: "default",
};

const Character = memo(({ name, image, status }) => (
  <Card
    hoverable
    className="character-card"
    cover={<img alt={name} src={image} loading="lazy" />}
  >
    <Card.Meta
      title={name}
      description={
        <Tag color={statusColorMap[status] || "default"}>{status}</Tag>
      }
    />
  </Card>
));

export default Character;
