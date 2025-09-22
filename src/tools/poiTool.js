import * as placesTools from "@esri/arcgis-rest-places";

const getCategories = async (authentication) => {
  try {
    const response = await placesTools.getCategories({
      authentication,
    });
    return response;
  } catch (error) {
    return undefined;
  }
};

const getPlacesFromCoordinates = async (
  authentication,
  latitude,
  longitude,
  radius,
  categoryId
) => {
  try {
    const response = await placesTools.findPlacesNearPoint({
      x: longitude,
      y: latitude,
      radius,
      categoryIds: [categoryId],
      authentication: authentication,
    });

    if (!response.results) {
      return "";
    } else {
      return response.results;
    }
  } catch (error) {
    console.error(error);
    return undefined;
  }
};

export { getPlacesFromCoordinates, getCategories };
