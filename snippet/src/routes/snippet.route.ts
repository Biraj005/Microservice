import express from 'express';
import { createSnippet, getSnippet } from '../controllers/snippet.controller.js';

const Router = express();

Router.route("/").post(createSnippet);
Router.route("/").get(getSnippet);


export default Router;