import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, setPersistence, browserLocalPersistence } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';
import { getFirestore, collection, getDocs, doc, setDoc, getDocFromServer, writeBatch, runTransaction, deleteDoc } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js';

const professorEmail = 'raphaeldeoliveiralima@gmail.com';
const classIds = ['sab-08', 'sab-10', 'sab-13', 'sab-15'];
let auth, db;

export async function init(config, callback) {
  const app = initializeApp(config);
  auth = getAuth(app);
  db = getFirestore(app);
  await setPersistence(auth, browserLocalPersistence);
  onAuthStateChanged(auth, callback);
}

export function login() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({prompt: 'select_account'});
  return signInWithPopup(auth, provider);
}

export function logout() {
  return signOut(auth);
}

const attemptCollection = isPhotoshop => isPhotoshop ? 'photoshopAttempts' : 'attempts';
const membership = email => doc(db, 'memberships', email);
const classDocument = id => doc(db, 'classes', id);

function classData(id, data) {
  return {
    id,
    name: 'S\u00e1bado \u00b7 ' + id.slice(-2) + 'h \u00b7 Prof. Raphael',
    illustrator: data?.illustrator ?? {mode: 'open', at: 0},
    photoshop: data?.photoshop ?? {mode: 'closed', at: 0}
  };
}

export async function access(user) {
  const token = await user.getIdTokenResult();
  if (token.signInProvider !== 'google.com' || token.claims.email_verified !== true || !user.email) {
    throw new Error('Verified Google account required');
  }
  const admin = user.email === professorEmail;
  const email = user.email.toLowerCase();
  const profile = admin ? null : (await getDocFromServer(membership(email))).data();
  const assignedClassId = classIds.includes(profile?.classId) ? profile.classId : null;
  const validProfile = assignedClassId && typeof profile.name === 'string' && profile.name.trim().length >= 3;
  const id = admin ? classIds[0] : validProfile ? profile.classId : null;
  const settings = id ? (await getDocFromServer(classDocument(id))).data() : null;
  return {admin, assignedClassId, profile: validProfile ? profile : null, cls: id ? classData(id, settings) : null};
}

export function register(user, name, classId) {
  const email = user.email.toLowerCase();
  return setDoc(membership(email), {email, name, classId});
}

export async function read(uid, isPhotoshop) {
  const snapshot = await getDocs(collection(db, 'students', uid, attemptCollection(isPhotoshop)));
  return snapshot.docs.map(entry => entry.data());
}

export function write(uid, attempt, isPhotoshop) {
  return setDoc(doc(db, 'students', uid, attemptCollection(isPhotoshop), attempt.id), attempt);
}

export async function adminData() {
  const [classes, members] = await Promise.all([
    Promise.all(classIds.map(async id => classData(id, (await getDocFromServer(classDocument(id))).data()))),
    getDocs(collection(db, 'memberships'))
  ]);
  return {classes, members: members.docs.map(entry => ({...entry.data(), email: entry.id}))};
}

export function saveClasses(classes, course) {
  const batch = writeBatch(db);
  for (const entry of classes) {
    batch.set(classDocument(entry.id), {[course]: entry[course]}, {merge: true});
  }
  return batch.commit();
}

export function saveRelease(id, course, release) {
  return setDoc(classDocument(id), {[course]: release}, {merge: true});
}

export function assign(email, classId) {
  const reference = membership(email);
  return runTransaction(db, async transaction => {
    const current = await transaction.get(reference);
    transaction.set(reference, {email, classId, name: current.data()?.name ?? ''});
  });
}

export function unassign(email) {
  return deleteDoc(membership(email));
}
