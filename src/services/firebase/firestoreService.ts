function createNotConfiguredError(methodName: string): Error {
  return new Error(
    `Cloud Firestore is not configured yet. Connect it manually before calling firestoreService.${methodName}.`,
  );
}

export interface FirestoreQueryConstraint {
  field: string;
  operator:
    | '=='
    | '!='
    | '<'
    | '<='
    | '>'
    | '>='
    | 'array-contains'
    | 'array-contains-any'
    | 'in'
    | 'not-in';
  value: string | number | boolean | string[] | number[];
}

export interface IFirestoreService {
  getDocument<T>(collection: string, id: string): Promise<T | null>;
  setDocument<T>(collection: string, id: string, data: T): Promise<void>;
  updateDocument<T extends Record<string, unknown>>(
    collection: string,
    id: string,
    data: Partial<T>,
  ): Promise<void>;
  listDocuments<T>(
    collection: string,
    constraints?: FirestoreQueryConstraint[],
  ): Promise<T[]>;
}

class FirestoreService implements IFirestoreService {
  async getDocument<T>(_collection: string, _id: string): Promise<T | null> {
    // TODO: Replace this with a Firestore document read.
    throw createNotConfiguredError('getDocument');
  }

  async setDocument<T>(
    _collection: string,
    _id: string,
    _data: T,
  ): Promise<void> {
    // TODO: Replace this with a Firestore document write.
    throw createNotConfiguredError('setDocument');
  }

  async updateDocument<T extends Record<string, unknown>>(
    _collection: string,
    _id: string,
    _data: Partial<T>,
  ): Promise<void> {
    // TODO: Replace this with a Firestore document update.
    throw createNotConfiguredError('updateDocument');
  }

  async listDocuments<T>(
    _collection: string,
    _constraints?: FirestoreQueryConstraint[],
  ): Promise<T[]> {
    // TODO: Replace this with a Firestore collection query.
    throw createNotConfiguredError('listDocuments');
  }
}

export const firestoreService = new FirestoreService();
