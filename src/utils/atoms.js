import { atom } from "recoil";

const userAtom = atom({
    key: "userAtom",
    default: null, // null nghĩa là chưa login
});
const joinDialogAtom = atom({
    key: "joinDialogAtom",
    default: false,
});
const createDialogAtom = atom({
    key: "createDialogAtom",
    default: false,
});
export { createDialogAtom, joinDialogAtom, userAtom };