import express from 'express';
import { createComment, getComment } from '../controller/commnet.controller.js';

const Router = express.Router();

Router.route("/:id/comment").post(createComment);
Router.route("/:id/comment").get(getComment)


export default Router;