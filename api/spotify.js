const {createSpotify} = require("../lib/spotify.cjs");
let refresh = process.env.SPOTIFY_REFRESH_TOKEN;
const spotify = createSpotify({
  exists: () => Boolean(refresh),
  read: () => refresh,
  save: value => { refresh = value; },
});
module.exports = spotify.serve;
