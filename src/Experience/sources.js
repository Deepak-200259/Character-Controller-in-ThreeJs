export default [
  {
    name: "environmentMapTexture",
    type: "cubeTexture",
    path: [
      "./static/textures/environmentMap/px.jpg",
      "./static/textures/environmentMap/nx.jpg",
      "./static/textures/environmentMap/py.jpg",
      "./static/textures/environmentMap/ny.jpg",
      "./static/textures/environmentMap/pz.jpg",
      "./static/textures/environmentMap/nz.jpg",
    ],
  },
  {
    name: "waterNormals",
    type: "texture",
    path: "./static/textures/waterNormals.jpg",
  },
  // {
  //   name: "grassNormalTexture",
  //   type: "texture",
  //   path: "textures/dirt/normal.jpg",
  // },
  {
    name: "islandModel",
    type: "gltfModel",
    path: "./static/models/island.glb",
  },
  {
    name: "character",
    type: "gltfModel",
    path: "./static/models/x-bot.glb",
  },
  {
    name: "backwardFastAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-backward-fast.glb",
  },
  {
    name: "backwardAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-backward.glb",
  },
  {
    name: "fallAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-fall.glb",
  },
  {
    name: "forwardFastAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-forward-fast.glb",
  },
  {
    name: "forwardAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-forward.glb",
  },
  {
    name: "idleAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-idle.glb",
  },
  {
    name: "jumpAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-jump-up.glb",
  },
  {
    name: "landAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-land.glb",
  },
  {
    name: "leftwardFastAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-leftward-fast.glb",
  },
  {
    name: "leftwardAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-leftward.glb",
  },
  {
    name: "rightwardFastAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-rightward-fast.glb",
  },
  {
    name: "rightwardAnim",
    type: "gltfModel",
    path: "./static/models/animations/ani-rightward.glb",
  },
];
