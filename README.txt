WT Color Library
================

INTRODUCTION
------------
WT Color Library provides a lightweight, beautifully styled approach to selecting 
colors in Drupal via taxonomy terms. 

Instead of typing hex codes into text fields on every node, site builders can 
manage a central library of colors (Supporting both HTML5 Hex pickers and CSS 
Gradients). When editing content, authors are presented with an elegant grid of 
clickable visual color swatches instead of standard radio buttons.

Key features:
* Automatically creates a 'WT Color Library' vocabulary.
* Validates color inputs: users can use a standard hex color picker or write 
  custom CSS (like linear gradients).
* Provides a visual "Color Preview" column on the taxonomy overview page.
* Includes a pre-configured Entity Reference view to filter available colors.
* Bundles a reusable field storage to quickly attach color options to any entity.

REQUIREMENTS
------------
This module requires the following core modules:
* Options
* Taxonomy
* Views

INSTALLATION
------------
1. Install as you would normally install a contributed Drupal module. Visit
   https://www.drupal.org/node/1897420 for further information.
2. Upon installation, the module automatically imports the necessary taxonomy 
   vocabulary, fields, and views.

CONFIGURATION AND USAGE
-----------------------
Once the module is installed, follow these steps to use it on your site:

1. MANAGE YOUR COLORS
   Navigate to the WT Color Library vocabulary:
   Path: /admin/structure/taxonomy/manage/wt_color_library/overview
   
   Add terms for each color you want to use. You can either select a solid 
   color using the Hex field (which uses your browser's native color picker) 
   OR you can enter raw CSS (e.g., `linear-gradient(90deg, #ff0000, #0000ff)`) 
   in the CSS field. Note: CSS takes priority over Hex.

2. REVIEW THE REFERENCE VIEW (Optional)
   The module provides an Entity Reference View that feeds the color selections.
   Path: /admin/structure/views/view/color
   You can modify this view if you want to change the sort order or filter out 
   unpublished colors.

3. ATTACH THE FIELD TO YOUR CONTENT
   To use the color selector on a content type (e.g., Article):
   a. Go to Structure > Content Types > [Your Content Type] > Manage fields.
   b. Click "Add field", choose "Re-use an existing field", and select 
      "Entity reference: field_wt_color_library_ref".
   c. On the Field Settings page, scroll down to "Reference type".
   d. Change "Reference method" to: "Views: Filter by an entity reference view".
   e. Under "View used to select the entities", select: "color - Entity Reference".
   f. Save the field settings.

4. SET UP THE WIDGET
   a. Click the "Manage form display" tab for your content type.
   b. Find your new Color Library field.
   c. Change the widget to "Check boxes/radio buttons".
   d. Save. 
   
   Now, when you create or edit a node of that type, your editors will see a 
   grid of interactive visual color swatches!

5. THEMING / TWIG USAGE (Front-end)
   To output the selected color in your theme, you need to extract the values 
   from the referenced taxonomy term in your Twig templates (e.g., inside 
   `node.html.twig` or `paragraph.html.twig`).
   
   Here is a working example of how to check for the CSS value first, fall 
   back to the Hex value, and apply it as an inline background style using 
   Drupal's attributes array:
   
   {# COLOR LOGIC #}
   {% if node.field_wt_color_library_ref.entity %}
     {% set color_term = node.field_wt_color_library_ref.entity %}
     {% set css_val = color_term.field_wt_color_css.value %}
     {% set hex_val = color_term.field_wt_color_hex.value %}
     
     {# CSS value takes priority over Hex #}
     {% set final_color_value = css_val ? css_val : hex_val %}
     
     {% if final_color_value %}
       {% set classes = classes|merge(['bkgcolor']) %}
       {% set attributes = attributes.setAttribute('style', attributes.style ~ ' background: ' ~ final_color_value ~ ';') %}
     {% endif %}
   {% endif %}
   
   {# Example HTML output #}
   <article{{ attributes.addClass(classes) }}>
     {{ content }}
   </article>

LICENSE
-------
This project is licensed under the GNU GENERAL PUBLIC LICENSE Version 2, 
June 1991. See the LICENSE.txt file for details.

MAINTAINERS
-----------
Current maintainers:
* Alexandros Pertsinidis (alexpertsi) - https://www.drupal.org/u/alexpertsi - https://web-thread.com
