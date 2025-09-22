import * as geocodingTools from "@esri/arcgis-rest-geocoding";

const getCoordinatesFromCity = async (authentication, city) => {
  try {
    const response = await geocodingTools.geocode({ city, authentication });
    if (response.candidates.length === 0) {
      return "";
    } else {
      return response.candidates[0].location;
    }
  } catch (error) {
    console.error(error);
    return undefined;
  }
};

const getCoordinatesFromAddress = async (authentication, address, city) => {
  try {
    const response = await geocodingTools.geocode({
      address,
      city,
      countryCode: "FR",
      authentication,
    });
    if (response.candidates.length === 0) {
      return "";
    } else {
      return response.candidates[0].location;
    }
  } catch (error) {
    console.error(error);
    return undefined;
  }
};

export { getCoordinatesFromCity, getCoordinatesFromAddress };
