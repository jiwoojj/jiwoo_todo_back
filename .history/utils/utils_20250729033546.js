import moment from "moment";

const getCurrentTime = () => {
    return moment().format("YYYY-MM-DD HH:mm:ss");
}

export {getCurrentTime};