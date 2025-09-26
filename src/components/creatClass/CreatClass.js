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
import { createDialogAtom } from "../../utils/atoms";
import {
    collection,
    addDoc,
    query,
    where,
    getDocs,
    doc,
    updateDoc,
} from "firebase/firestore";

function CreateClass() {
    const [user] = useAuthState(auth);
    const [open, setOpen] = useRecoilState(createDialogAtom);
    const [className, setClassName] = useState("");

    const handleClose = () => {
        setOpen(false);
    };

    const createClass = async () => {
        try {
            // 1. Tạo classroom mới
            const newClassRef = await addDoc(collection(db, "classes"), {
                creatorUid: user.uid,
                name: className,
                creatorName: user.displayName,
                creatorPhoto: user.photoURL,
                posts: [],
            });

            // 2. Tìm user hiện tại trong collection "users"
            const q = query(collection(db, "users"), where("uid", "==", user.uid));
            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                const userDoc = querySnapshot.docs[0];
                const userData = userDoc.data();
                let userClasses = userData.enrolledClassrooms || [];

                // 3. Push classroom mới vào danh sách của user
                userClasses.push({
                    id: newClassRef.id,
                    name: className,
                    creatorName: user.displayName,
                    creatorPhoto: user.photoURL,
                });

                // 4. Update user document
                const userDocRef = doc(db, "users", userDoc.id);
                await updateDoc(userDocRef, {
                    enrolledClassrooms: userClasses,
                });
            }

            handleClose();
            alert("Classroom created successfully!");
        } catch (err) {
            alert(`Cannot create class - ${err.message}`);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="form-dialog-title"
        >
            <DialogTitle id="form-dialog-title">Create class</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    Enter the name of class and we will create a classroom for you!
                </DialogContentText>
                <TextField
                    autoFocus
                    margin="dense"
                    label="Class Name"
                    type="text"
                    fullWidth
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} color="primary">
                    Cancel
                </Button>
                <Button onClick={createClass} color="primary">
                    Create
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default CreateClass;
