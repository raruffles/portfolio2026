import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, setPersistence, browserLocalPersistence } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';
import { getFirestore, collection, getDocs, doc, setDoc } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js';
let auth,db;
export async function init(config,callback){const app=initializeApp(config);auth=getAuth(app);db=getFirestore(app);await setPersistence(auth,browserLocalPersistence);onAuthStateChanged(auth,callback);}
export function login(){const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});return signInWithPopup(auth,provider);}
export function logout(){return signOut(auth);}
export async function read(uid){const snapshot=await getDocs(collection(db,'students',uid,'attempts'));return snapshot.docs.map(d=>d.data());}
export function write(uid,a){return setDoc(doc(db,'students',uid,'attempts',a.id),a);}
