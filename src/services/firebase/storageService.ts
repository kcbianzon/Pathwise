export interface StorageUploadResult {
  path: string;
  downloadUrl: string;
}

function createNotConfiguredError(methodName: string): Error {
  return new Error(
    `Firebase Storage is not configured yet. Connect it manually before calling storageService.${methodName}.`,
  );
}

export interface IStorageService {
  uploadFile(path: string, fileUri: string): Promise<StorageUploadResult>;
  getDownloadUrl(path: string): Promise<string>;
  deleteFile(path: string): Promise<void>;
}

class StorageService implements IStorageService {
  async uploadFile(
    _path: string,
    _fileUri: string,
  ): Promise<StorageUploadResult> {
    // TODO: Replace this with a Firebase Storage upload implementation.
    throw createNotConfiguredError('uploadFile');
  }

  async getDownloadUrl(_path: string): Promise<string> {
    // TODO: Replace this with a Firebase Storage download URL lookup.
    throw createNotConfiguredError('getDownloadUrl');
  }

  async deleteFile(_path: string): Promise<void> {
    // TODO: Replace this with a Firebase Storage delete call.
    throw createNotConfiguredError('deleteFile');
  }
}

export const storageService = new StorageService();
