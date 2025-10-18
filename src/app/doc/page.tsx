import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";
const page = () => {
  return (
    <div>
      <h2>API Doc</h2>
      <SwaggerUI url="swagger.json" />
    </div>
  );
};

export default page;