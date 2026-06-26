var APP_DATA = {
  "scenes": [
    {
      "id": "0-road-entrance",
      "name": "Road Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1441,
      "initialViewParameters": {
        "yaw": -2.7062663626215553,
        "pitch": -0.21234859151029895,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.4436266191749905,
          "pitch": 0.1130456706024745,
          "rotation": 0,
          "target": "1-pajar-talav-entrance"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.2708105133406136,
          "pitch": -0.013614243543218052,
          "title": "Entrance Gate",
          "text": "Pajar Talav Entrance"
        }
      ]
    },
    {
      "id": "1-pajar-talav-entrance",
      "name": "Pajar Talav Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1474.5,
      "initialViewParameters": {
        "yaw": 2.105554954037113,
        "pitch": -0.030649624615751492,
        "fov": 1.325599857056214
      },
      "linkHotspots": [],
      "infoHotspots": []
    }
  ],
  "name": "Pajar Talav 360",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
