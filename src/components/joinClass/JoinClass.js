import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    TextField,
} from "@mui/material";
import React, { useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { useRecoilState } from "recoil";
import { auth, db } from "../../firebase";
import { joinDialogAtom } from "../../utils/atoms";

// Firestore imports v9
import {
    doc,
    getDoc,
    collection,
    query,
    where,
    getDocs,
    updateDoc,
    arrayUnion
} from "firebase/firestore";

function JoinClass() {
    const [open, setOpen] = useRecoilState(joinDialogAtom);
    const [user] = useAuthState(auth);
    const [classId, setClassId] = useState("");

    const handleClose = () => {
        setOpen(false);
        setClassId("");
    };

    const joinClass = async () => {
        try {
            // check if class exists
            const classRef = doc(db, "classes", classId);
            const classSnap = await getDoc(classRef);

            if (!classSnap.exists()) {
                return alert(`Class doesn't exist, please provide correct ID`);
            }

            const classData = classSnap.data();

            // find user by uid
            const userQuery = query(collection(db, "users"), where("uid", "==", user.uid));
            const userSnap = await getDocs(userQuery);

            if (userSnap.empty) {
                return alert("User not found in database!");
            }

            const userDoc = userSnap.docs[0];
            const userData = userDoc.data();

            let tempClassrooms = userData.enrolledClassrooms || [];
            // tránh bị duplicate
            const alreadyJoined = tempClassrooms.some((c) => c.id === classId);
            if (alreadyJoined) {
                return alert("You have already joined this class!");
            }

            tempClassrooms.push({
                creatorName: classData.creatorName,
                creatorPhoto: classData.creatorPhoto,
                id: classId,
                name: classData.name,
            });

            await updateDoc(userDoc.ref, {
                enrolledClassrooms: tempClassrooms,
            });
            await updateDoc(classRef, {
                members: arrayUnion({
                    uid: user.uid,
                    name: user.displayName,
                    photo: user.photoURL
                })
            });

            alert(`Enrolled in ${classData.name} successfully!`);
            handleClose();
        } catch (err) {
            console.error(err);
            alert(err.message);
        }
    };

    return (
        <div className="joinClass">
            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="form-dialog-title"
            >
                <DialogTitle id="form-dialog-title">Join class</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Enter ID of the class to join the classroom
                    </DialogContentText>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Class ID"
                        type="text"
                        fullWidth
                        value={classId}
                        onChange={(e) => setClassId(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} color="primary">
                        Cancel
                    </Button>
                    <Button onClick={joinClass} color="primary">
                        Join
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}

export default JoinClass;
