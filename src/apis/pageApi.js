// src/apis/pageApi.js
import { authAxios, withoutAuthAxios } from "../config/config";

// Pages
export const createPage = async (data) => {
  try {
    const response = await authAxios().post("/page", data);
    return response.data;
  } catch (error) {
    console.error("Error creating page:", error);
    throw error;
  }
};

export const getPage = async (pageId) => {
  try {
    const response = await authAxios().get(`/page/${pageId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching page:", error);
    throw error;
  }
};

export const updatePage = async (pageId, data) => {
  try {
    const response = await authAxios().put(`/page/${pageId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating page:", error);
    throw error;
  }
};

export const deletePage = async (pageId) => {
  try {
    const response = await authAxios().delete(`/page/${pageId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting page:", error);
    throw error;
  }
};

// Blocks
export const createBlock = async (block) => {
  try {
    const response = await authAxios().post("/blocks", {
      ...block,
      pageId: block.pageId,  // force include
    });
    return response.data;
  } catch (error) {
    console.error("Error creating block:", error);
    throw error;
  }
};

export const updateBlock = async (blockId, data) => {
  try {
    const response = await authAxios().put(`/blocks/${blockId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating block:", error);
    throw error;
  }
};

export const deleteBlock = async (blockId) => {
  try {
    const response = await authAxios().delete(`/blocks/${blockId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting block:", error);
    throw error;
  }
};

export const getBlocks = async (pageId) => {
  try {
    const response = await authAxios().get(`/blocks/page/${pageId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching blocks:", error);
    throw error;
  }
};

// Preview (no auth needed)
export const getPreview = async (pageId) => {
  try {
    const response = await withoutAuthAxios().get(`/page/preview/${pageId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching preview:", error);
    throw error;
  }
};