
// Sample shop data in Nairobi
const shops = [
  {
    id: 1,
    name: "Nairobi Supermarket",
    address: "Moi Avenue, Nairobi",
    latitude: -1.286389,
    longitude: 36.817223
  },
  {
    id: 2,
    name: "Java House",
    address: "Kenya Cinema, Nairobi",
    latitude: -1.28333,
    longitude: 36.81667
  },
  {
    id: 3,
    name: "Chandarana Foodplus",
    address: "Westlands, Nairobi",
    latitude: -1.266389,
    longitude: 36.801389
  },
  {
    id: 4,
    name: "Tuskys Supermarket",
    address: "Ngong Road, Nairobi",
    latitude: -1.309167,
    longitude: 36.769722
  },
  {
    id: 5,
    name: "QuickMart",
    address: "Kibera, Nairobi",
    latitude: -1.319167,
    longitude: 36.816389
  },
  {
    id: 6,
    name: "Eastleigh Market",
    address: "Eastleigh, Nairobi",
    latitude: -1.251389,
    longitude: 36.826389
  },
  {
    id: 7,
    name: "Gikambura Market",
    address: "Gikambura, Nairobi",
    latitude: -1.161389,
    longitude: 36.736389
  },
  {
    id: 8,
    name: "Lavington Mall",
    address: "Lavington, Nairobi",
    latitude: -1.263889,
    longitude: 36.772222
  },
  {
    id: 9,
    name: "Westgate Shopping Mall",
    address: "Westlands, Nairobi",
    latitude: -1.262222,
    longitude: 36.808611
  },
  {
    id: 10,
    name: "Sarit Centre",
    address: "Westlands, Nairobi",
    latitude: -1.269722,
    longitude: 36.808611
  }
];

const getShops = (req, res) => {
  res.json(shops);
};




module.exports = {
  getShops,
};


