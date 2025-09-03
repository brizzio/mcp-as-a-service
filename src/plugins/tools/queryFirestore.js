const { initializeApp, applicationDefault } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

const app = initializeApp({ credential: applicationDefault() });
const db = getFirestore();

module.exports = {
  name: "queryFirestore",
  description: "Query a Firestore document by collection and ID",
  handler: async ({ collection, id }) => {
    if(!collection || !id) throw new Error("Missing collection or id");

    const doc = await db.collection(collection).doc(id).get();
    if(!doc.exists) return { data: null };
    return { data: doc.data() };
  }
};


//Requires GOOGLE_APPLICATION_CREDENTIALS environment variable pointing to your service account JSON.