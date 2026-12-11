import NodeCache from "node-cache";

const appCache = new NodeCache({ stdTTL: 100, checkperiod: 120 });

export default appCache;
